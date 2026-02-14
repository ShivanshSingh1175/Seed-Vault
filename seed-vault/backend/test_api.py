"""
Quick API test script
Run: python test_api.py
"""

import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Test root endpoint"""
    print("\n1. Testing health check...")
    response = requests.get(f"{BASE_URL}/")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    assert response.status_code == 200

def test_get_seeds():
    """Test get seeds endpoint"""
    print("\n2. Testing get seeds...")
    response = requests.get(f"{BASE_URL}/seeds")
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Found {len(data)} seeds")
    if data:
        print(f"First seed: {data[0]['name']}")
        print(f"Resilience score: {data[0].get('resilience_score', 'N/A')}")
    assert response.status_code == 200

def test_get_seeds_with_location():
    """Test get seeds with location filter"""
    print("\n3. Testing get seeds with location filter...")
    params = {
        "lat": 28.6139,
        "lng": 77.2090,
        "radius": 100
    }
    response = requests.get(f"{BASE_URL}/seeds", params=params)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Found {len(data)} seeds within 100km of Delhi")
    assert response.status_code == 200

def test_get_vaults():
    """Test get vaults endpoint"""
    print("\n4. Testing get vaults...")
    response = requests.get(f"{BASE_URL}/vaults")
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Found {len(data)} vaults")
    if data:
        vault = data[0]
        print(f"First vault: {vault['name']}")
        print(f"Progress: {vault.get('progress_percent', 0)}%")
    assert response.status_code == 200

def test_flood_alert():
    """Test flood alert simulation"""
    print("\n5. Testing flood alert...")
    response = requests.post(f"{BASE_URL}/flood-alert/Dehradun")
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {data}")
    assert response.status_code == 200

def test_get_events():
    """Test get events endpoint"""
    print("\n6. Testing get events...")
    response = requests.get(f"{BASE_URL}/events?limit=10")
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Found {len(data)} recent events")
    if data:
        event = data[0]
        print(f"Latest event: {event['type']} at {event['timestamp']}")
    assert response.status_code == 200

def test_evacuate_seed():
    """Test seed evacuation"""
    print("\n7. Testing seed evacuation...")
    
    # First get a seed ID
    response = requests.get(f"{BASE_URL}/seeds")
    seeds = response.json()
    
    if seeds:
        seed_id = seeds[0]['id']
        print(f"Evacuating seed: {seeds[0]['name']}")
        
        response = requests.post(f"{BASE_URL}/evacuate-seed/{seed_id}")
        print(f"Status: {response.status_code}")
        data = response.json()
        print(f"Response: {data}")
        assert response.status_code == 200
    else:
        print("No seeds found to evacuate")

def test_fund_vault():
    """Test vault funding (off-chain)"""
    print("\n8. Testing vault funding...")
    
    # First get a vault ID
    response = requests.get(f"{BASE_URL}/vaults")
    vaults = response.json()
    
    if vaults:
        vault_id = vaults[0]['id']
        print(f"Funding vault: {vaults[0]['name']}")
        
        payload = {
            "amount": 0.1,
            "tx_hash": "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef"
        }
        
        response = requests.post(f"{BASE_URL}/fund-vault/{vault_id}", json=payload)
        print(f"Status: {response.status_code}")
        data = response.json()
        print(f"Response: {data}")
        assert response.status_code == 200
    else:
        print("No vaults found to fund")

def main():
    print("=" * 60)
    print("Bio-Cultural Seed Vault API Test Suite")
    print("=" * 60)
    print(f"Testing API at: {BASE_URL}")
    print("Make sure the backend is running!")
    print("=" * 60)
    
    try:
        test_health()
        test_get_seeds()
        test_get_seeds_with_location()
        test_get_vaults()
        test_flood_alert()
        test_get_events()
        test_evacuate_seed()
        test_fund_vault()
        
        print("\n" + "=" * 60)
        print("✅ All tests passed!")
        print("=" * 60)
        
    except requests.exceptions.ConnectionError:
        print("\n❌ Error: Could not connect to API")
        print("Make sure the backend is running at http://localhost:8000")
    except AssertionError as e:
        print(f"\n❌ Test failed: {e}")
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")

if __name__ == "__main__":
    main()
