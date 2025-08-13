# Cert Cleanup

A utility script to migrate Cloudflare custom hostnames from Let's Encrypt to Google CA certificates.

## Description

This tool automatically identifies custom hostnames in your Cloudflare zone that have pending Let's Encrypt certificates and updates them to use Google CA instead.

## Requirements

- Node.js
- Cloudflare API Token with appropriate permissions
- Cloudflare Zone ID

## Setup

1. Clone this repository
2. Install dependencies:

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

- `CF_API_TOKEN`: Your Cloudflare API token with permissions to read and modify custom hostnames
- `CF_ZONE_ID`: The ID of the Cloudflare zone containing the custom hostnames

## Usage

Run the script with: `npm run start`

The script will:

1. Connect to the Cloudflare API
2. List all custom hostnames in the specified zone
3. Find hostnames with pending Let's Encrypt certificates
4. Update those certificates to use Google CA instead
