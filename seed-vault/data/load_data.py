"""
Script to load sample data into Supabase
Run: python load_data.py
"""

import os
import csv
import json
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

# Initialize Supabase client
supabase: Client = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

def load_seeds():
    """Load seeds from CSV"""
    print("Loading seeds...")
    
    with open('seeds.csv', 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        seeds = []
        
        for row in reader:
            seed = {
                'name': row['name'],
                'variety': row['variety'],
                'gps_lat': float(row['gps_lat']),
                'gps_lng': float(row['gps_lng']),
                'elevation_m': int(row['elevation_m']),
                'resilience_traits': {
                    'deep_rooted': row['deep_rooted'].lower() == 'true',
                    'water_tolerant': row['water_tolerant'].lower() == 'true',
                    'drought_resistant': row['drought_resistant'].lower() == 'true',
                    'salt_tolerant': row['salt_tolerant'].lower() == 'true'
                },
                'oral_history': row['oral_history'],
                'risk_score': 0.0
            }
            seeds.append(seed)
    
    # Insert in batches
    response = supabase.table('seeds').insert(seeds).execute()
    print(f"Loaded {len(seeds)} seeds")

def load_vaults():
    """Load sample vaults"""
    print("Loading vaults...")
    
    vaults = [
        {
            'name': 'Dehradun Community Vault',
            'community_wallet': '0x0000000000000000000000000000000000000001',
            'gps_lat': 30.3165,
            'gps_lng': 78.0322,
            'funding_goal': 1.0,
            'raised': 0.15,
            'milestone': 'Phase 1: Storage facility construction',
            'contract_vault_id': None  # Set after creating in smart contract
        },
        {
            'name': 'Bihar Flood-Resilient Vault',
            'community_wallet': '0x0000000000000000000000000000000000000002',
            'gps_lat': 25.5941,
            'gps_lng': 85.1376,
            'funding_goal': 2.0,
            'raised': 0.8,
            'milestone': 'Phase 2: Climate control systems',
            'contract_vault_id': None
        },
        {
            'name': 'Lucknow Heritage Seed Bank',
            'community_wallet': '0x0000000000000000000000000000000000000003',
            'gps_lat': 26.8467,
            'gps_lng': 80.9462,
            'funding_goal': 1.5,
            'raised': 0.3,
            'milestone': 'Phase 1: Documentation and cataloging',
            'contract_vault_id': None
        },
        {
            'name': 'Haridwar Sacred Seed Vault',
            'community_wallet': '0x0000000000000000000000000000000000000004',
            'gps_lat': 29.9457,
            'gps_lng': 78.1642,
            'funding_goal': 1.2,
            'raised': 0.95,
            'milestone': 'Phase 3: Community training programs',
            'contract_vault_id': None
        },
        {
            'name': 'Jaipur Desert Adaptation Center',
            'community_wallet': '0x0000000000000000000000000000000000000005',
            'gps_lat': 26.9124,
            'gps_lng': 75.7873,
            'funding_goal': 1.8,
            'raised': 0.2,
            'milestone': 'Phase 1: Research facility setup',
            'contract_vault_id': None
        },
        {
            'name': 'Shimla Mountain Seed Preserve',
            'community_wallet': '0x0000000000000000000000000000000000000006',
            'gps_lat': 31.1048,
            'gps_lng': 77.1734,
            'funding_goal': 2.5,
            'raised': 1.2,
            'milestone': 'Phase 2: Cold storage expansion',
            'contract_vault_id': None
        },
        {
            'name': 'Varanasi Cultural Heritage Vault',
            'community_wallet': '0x0000000000000000000000000000000000000007',
            'gps_lat': 25.3176,
            'gps_lng': 82.9739,
            'funding_goal': 1.0,
            'raised': 0.65,
            'milestone': 'Phase 2: Oral history documentation',
            'contract_vault_id': None
        },
        {
            'name': 'Chandigarh Research Seed Bank',
            'community_wallet': '0x0000000000000000000000000000000000000008',
            'gps_lat': 30.7333,
            'gps_lng': 76.7794,
            'funding_goal': 3.0,
            'raised': 0.5,
            'milestone': 'Phase 1: Laboratory equipment',
            'contract_vault_id': None
        },
        {
            'name': 'Agra Yamuna Basin Vault',
            'community_wallet': '0x0000000000000000000000000000000000000009',
            'gps_lat': 27.1767,
            'gps_lng': 78.0081,
            'funding_goal': 1.3,
            'raised': 0.4,
            'milestone': 'Phase 1: Flood protection infrastructure',
            'contract_vault_id': None
        },
        {
            'name': 'Bikaner Arid Zone Seed Bank',
            'community_wallet': '0x000000000000000000000000000000000000000A',
            'gps_lat': 28.0229,
            'gps_lng': 73.3119,
            'funding_goal': 1.6,
            'raised': 0.75,
            'milestone': 'Phase 2: Drought-resistant variety trials',
            'contract_vault_id': None
        }
    ]
    
    response = supabase.table('vaults').insert(vaults).execute()
    print(f"Loaded {len(vaults)} vaults")
    print("NOTE: contract_vault_id is NULL. After deploying smart contract,")
    print("      create vaults on-chain and update the contract_vault_id column.")

def main():
    print("Starting data load...")
    print("Make sure you have:")
    print("1. Created Supabase project")
    print("2. Run schema.sql")
    print("3. Set SUPABASE_URL and SUPABASE_KEY in .env")
    print()
    
    try:
        load_seeds()
        load_vaults()
        print("\n✅ Data loaded successfully!")
    except Exception as e:
        print(f"\n❌ Error loading data: {e}")
        print("Make sure your Supabase credentials are correct in .env")

if __name__ == "__main__":
    main()
