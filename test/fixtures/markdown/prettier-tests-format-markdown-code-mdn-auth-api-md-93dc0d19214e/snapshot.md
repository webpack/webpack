## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:code-fenced[3,800] enter:code-fenced-fence[3,17] enter:code-fenced-fence-sequence[3,6] exit:code-fenced-fence-sequence[3,6] enter:code-fenced-fence-info[6,16] exit:code-fenced-fence-info[6,16] exit:code-fenced-fence[3,17] enter:code-fenced-value[17,796] exit:code-fenced-value[17,796] enter:code-fenced-fence[796,800] enter:code-fenced-fence-sequence[796,799] exit:code-fenced-fence-sequence[796,799] exit:code-fenced-fence[796,800] exit:code-fenced[3,800] end=800
```

## parses: tree

```
Root[0,800]
  children: Code[3,800] name="javascript" value="\n\n// sample arguments for registration\nconst createCredentialDefaultArgs = {\n          publicKey: {\n    // Relying Party (a.k.a. - Service):\n  rp: {\n      name: \"Acme\",    },\n    // User:\n    user: {\n      id: new Uint8Array(16),\n      name: \"carina.p.anand@example.com\",   displayName: \"Carina P. Anand\",\n    },\n    pubKeyCredParams: [\n      {\n        type: \"public-key\",\n        alg: -7,\n      },\n    ],\n    attestation: \"direct\",\n    timeout: 60000,\n    challenge: new Uint8Array(\n[\n      // must be a cryptographically random number sent from a server\n      0x8c, 0x0a, 0x26, 0xff, 0x22, 0x91, 0xc1, 0xe9, 0xb9, 0x4e, 0x2e, 0x17, 0x1a, 0x98, 0x6a, 0x73, 0x71, 0x9d, 0x43, 0x48, 0xd5, 0xa7, 0x6a, 0x15, 0x7e, 0x38,\n  0x94, 0x52, 0x77, 0x97, 0x0f, 0xef,\n    ]).buffer,\n  },\n};\n" lang[6,16]
```

## prints {"mode":"beautify"}: code

````
```javascript


// sample arguments for registration
const createCredentialDefaultArgs = {
          publicKey: {
    // Relying Party (a.k.a. - Service):
  rp: {
      name: "Acme",    },
    // User:
    user: {
      id: new Uint8Array(16),
      name: "carina.p.anand@example.com",   displayName: "Carina P. Anand",
    },
    pubKeyCredParams: [
      {
        type: "public-key",
        alg: -7,
      },
    ],
    attestation: "direct",
    timeout: 60000,
    challenge: new Uint8Array(
[
      // must be a cryptographically random number sent from a server
      0x8c, 0x0a, 0x26, 0xff, 0x22, 0x91, 0xc1, 0xe9, 0xb9, 0x4e, 0x2e, 0x17, 0x1a, 0x98, 0x6a, 0x73, 0x71, 0x9d, 0x43, 0x48, 0xd5, 0xa7, 0x6a, 0x15, 0x7e, 0x38,
  0x94, 0x52, 0x77, 0x97, 0x0f, 0xef,
    ]).buffer,
  },
};
```
````

## prints {"mode":"copy"}: code

````



```javascript


// sample arguments for registration
const createCredentialDefaultArgs = {
          publicKey: {
    // Relying Party (a.k.a. - Service):
  rp: {
      name: "Acme",    },
    // User:
    user: {
      id: new Uint8Array(16),
      name: "carina.p.anand@example.com",   displayName: "Carina P. Anand",
    },
    pubKeyCredParams: [
      {
        type: "public-key",
        alg: -7,
      },
    ],
    attestation: "direct",
    timeout: 60000,
    challenge: new Uint8Array(
[
      // must be a cryptographically random number sent from a server
      0x8c, 0x0a, 0x26, 0xff, 0x22, 0x91, 0xc1, 0xe9, 0xb9, 0x4e, 0x2e, 0x17, 0x1a, 0x98, 0x6a, 0x73, 0x71, 0x9d, 0x43, 0x48, 0xd5, 0xa7, 0x6a, 0x15, 0x7e, 0x38,
  0x94, 0x52, 0x77, 0x97, 0x0f, 0xef,
    ]).buffer,
  },
};
```

````
