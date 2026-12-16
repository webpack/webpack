## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([12,13] name[13,14] )[14,15] =>[16,18] ([19,20] name[20,21] )[21,22] =>[23,25] ([26,27] name[27,28] )[28,29] =>[30,32] name[37,38] /[39,40] num[41,52] +/-[53,54] ([55,56] name[56,57] *[58,59] name[60,78] ([78,79] name[79,80] )[80,81] )[81,82] /[83,84] name[85,89] .[89,90] name[90,92] ;[92,93] name[95,102] .[102,103] name[103,106] ([106,107] string[107,151|108,150]="https://preview-9992--prettier.netlify.app" ,[151,152] name[153,157] =>[158,160] name[161,165] =>[166,168] {[169,170] name[173,180] .[180,181] name[181,184] ([184,185] name[185,189] ,[189,190] name[191,195] )[195,196] ;[196,197] }[198,199] )[199,200] ;[200,201] name[203,210] .[210,211] name[211,214] ([214,215] string[215,259|216,258]="https://preview-9992--prettier.netlify.app" ,[259,260] name[261,265] =>[266,268] name[269,273] =>[274,276] name[277,281] =>[282,284] {[285,286] name[289,296] .[296,297] name[297,300] ([300,301] name[301,305] ,[305,306] name[307,311] )[311,312] ;[312,313] }[314,315] )[315,316] ;[316,317] name[319,326] .[326,327] name[327,330] ([330,331] string[331,375|332,374]="https://preview-9992--prettier.netlify.app" ,[375,376] name[377,381] =>[382,384] name[385,389] =>[390,392] name[393,448] =>[449,451] {[452,453] name[456,463] .[463,464] name[464,467] ([467,468] name[468,472] ,[472,473] name[474,478] )[478,479] ;[479,480] }[481,482] )[482,483] ;[483,484] end=484
```

## parses: tree

```
Program[0,484] sourceType="module"
  body[0]: VariableDeclaration[0,93] kind="const"
    declarations: VariableDeclarator[6,92]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[12,92] expression
        params: Identifier[13,14] name="x"
        body: ArrowFunctionExpression[19,92] expression
          params: Identifier[20,21] name="y"
          body: ArrowFunctionExpression[26,92] expression
            params: Identifier[27,28] name="z"
            body: BinaryExpression[37,92] operator="+"
              left: BinaryExpression[37,52] operator="/"
                left: Identifier[37,38] name="x"
                right: Literal[41,52] value=0.123456789 raw="0.123456789"
              right: BinaryExpression[55,92] operator="/"
                left: BinaryExpression[56,81] operator="*"
                  left: Identifier[56,57] name="y"
                  right: CallExpression[60,81]
                    callee: Identifier[60,78] name="calculateSomething"
                    arguments: Identifier[79,80] name="z"
                right: MemberExpression[85,92]
                  object: Identifier[85,89] name="Math"
                  property: Identifier[90,92] name="PI"
  body[1]: ExpressionStatement[95,201]
    expression: CallExpression[95,200]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="request"
        property: Identifier[103,106] name="get"
      arguments[0]: Literal[107,151] value="https://preview-9992--prettier.netlify.app" raw="'https://preview-9992--prettier.netlify.app'"
      arguments[1]: ArrowFunctionExpression[153,199] expression
        params: Identifier[153,157] name="head"
        body: ArrowFunctionExpression[161,199]
          params: Identifier[161,165] name="body"
          body: BlockStatement[169,199]
            body: ExpressionStatement[173,197]
              expression: CallExpression[173,196]
                callee: MemberExpression[173,184]
                  object: Identifier[173,180] name="console"
                  property: Identifier[181,184] name="log"
                arguments[0]: Identifier[185,189] name="head"
                arguments[1]: Identifier[191,195] name="body"
  body[2]: ExpressionStatement[203,317]
    expression: CallExpression[203,316]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="request"
        property: Identifier[211,214] name="get"
      arguments[0]: Literal[215,259] value="https://preview-9992--prettier.netlify.app" raw="'https://preview-9992--prettier.netlify.app'"
      arguments[1]: ArrowFunctionExpression[261,315] expression
        params: Identifier[261,265] name="head"
        body: ArrowFunctionExpression[269,315] expression
          params: Identifier[269,273] name="body"
          body: ArrowFunctionExpression[277,315]
            params: Identifier[277,281] name="mody"
            body: BlockStatement[285,315]
              body: ExpressionStatement[289,313]
                expression: CallExpression[289,312]
                  callee: MemberExpression[289,300]
                    object: Identifier[289,296] name="console"
                    property: Identifier[297,300] name="log"
                  arguments[0]: Identifier[301,305] name="head"
                  arguments[1]: Identifier[307,311] name="body"
  body[3]: ExpressionStatement[319,484]
    expression: CallExpression[319,483]
      callee: MemberExpression[319,330]
        object: Identifier[319,326] name="request"
        property: Identifier[327,330] name="get"
      arguments[0]: Literal[331,375] value="https://preview-9992--prettier.netlify.app" raw="'https://preview-9992--prettier.netlify.app'"
      arguments[1]: ArrowFunctionExpression[377,482] expression
        params: Identifier[377,381] name="head"
        body: ArrowFunctionExpression[385,482] expression
          params: Identifier[385,389] name="body"
          body: ArrowFunctionExpression[393,482]
            params: Identifier[393,448] name="modyLoremIpsumDolorAbstractProviderFactoryServiceModule"
            body: BlockStatement[452,482]
              body: ExpressionStatement[456,480]
                expression: CallExpression[456,479]
                  callee: MemberExpression[456,467]
                    object: Identifier[456,463] name="console"
                    property: Identifier[464,467] name="log"
                  arguments[0]: Identifier[468,472] name="head"
                  arguments[1]: Identifier[474,478] name="body"
```

## prints {"mode":"beautify"}: code

```
const a = (x) => (y) => (z) => x / .123456789 +
  y * calculateSomething(z) / Math.PI;

request.get(
  "https://preview-9992--prettier.netlify.app",
  (head) => (body) => {
    console.log(head, body);
  }
);

request.get(
  "https://preview-9992--prettier.netlify.app",
  (head) => (body) => (mody) => {
    console.log(head, body);
  }
);

request.get(
  "https://preview-9992--prettier.netlify.app",
  (head) => (body) => (
    modyLoremIpsumDolorAbstractProviderFactoryServiceModule
  ) => {
    console.log(head, body);
  }
);
```

## prints {"mode":"minify"}: code

```
const a=x=>y=>z=>x/.123456789+y*calculateSomething(z)/Math.PI;request.get("https://preview-9992--prettier.netlify.app",head=>body=>{console.log(head,body)});request.get("https://preview-9992--prettier.netlify.app",head=>body=>mody=>{console.log(head,body)});request.get("https://preview-9992--prettier.netlify.app",head=>body=>modyLoremIpsumDolorAbstractProviderFactoryServiceModule=>{console.log(head,body)});
```

## prints {"mode":"copy"}: code

```
const a =
  (x) => (y) => (z) =>
    x / 0.123456789 + (y * calculateSomething(z)) / Math.PI;

request.get('https://preview-9992--prettier.netlify.app', head => body => {
  console.log(head, body);
});

request.get('https://preview-9992--prettier.netlify.app', head => body => mody => {
  console.log(head, body);
});

request.get('https://preview-9992--prettier.netlify.app', head => body => modyLoremIpsumDolorAbstractProviderFactoryServiceModule => {
  console.log(head, body);
});
```
