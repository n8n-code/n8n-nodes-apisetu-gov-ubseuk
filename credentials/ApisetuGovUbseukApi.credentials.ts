import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovUbseukApi implements ICredentialType {
        name = 'N8nDevApisetuGovUbseukApi';

        displayName = 'Apisetu Gov Ubseuk API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovUbseuk/apisetu-gov-ubseuk.svg', dark: 'file:../nodes/ApisetuGovUbseuk/apisetu-gov-ubseuk.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/ubseuk/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/ubseuk/v3',
                        description: 'The base URL of your Apisetu Gov Ubseuk API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
