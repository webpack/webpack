## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] return[21,27] !/~[28,29] !/~[29,30] +/-[30,31] +/-[31,32] name[32,33] ;[33,34] }[35,36] name[37,44] .[44,45] name[45,48] ([48,49] name[49,54] ([54,55] +/-[55,56] num[56,57] )[57,58] ,[58,59] name[60,65] ([65,66] name[66,69] )[69,70] ,[70,71] name[72,77] ([77,78] {[78,79] name[80,87] ([87,88] )[88,89] {[90,91] name[92,99] .[99,100] name[100,103] ([103,104] string[104,110|105,109]="read" )[110,111] ;[111,112] return[113,119] num[120,121] ;[121,122] }[123,124] }[125,126] )[126,127] )[127,128] ;[128,129] try[130,133] {[134,135] name[137,142] ([142,143] num[143,145]=1n )[145,146] ;[146,147] }[148,149] catch[150,155] ([156,157] name[157,162] )[162,163] {[164,165] name[167,174] .[174,175] name[175,178] ([178,179] name[179,184] .[184,185] name[185,189] )[189,190] ;[190,191] }[192,193] end=194
```

## parses: tree

```
Program[0,194] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,14] name="truth"
    params: Identifier[15,16] name="x"
    body: BlockStatement[18,36]
      body: ReturnStatement[21,34]
        argument: UnaryExpression[28,33] prefix operator="!"
          argument: UnaryExpression[29,33] prefix operator="!"
            argument: UnaryExpression[30,33] prefix operator="-"
              argument: UnaryExpression[31,33] prefix operator="+"
                argument: Identifier[32,33] name="x"
  body[1]: ExpressionStatement[37,129]
    expression: CallExpression[37,128]
      callee: MemberExpression[37,48]
        object: Identifier[37,44] name="console"
        property: Identifier[45,48] name="log"
      arguments[0]: CallExpression[49,58]
        callee: Identifier[49,54] name="truth"
        arguments: UnaryExpression[55,57] prefix operator="-"
          argument: Literal[56,57] value=0 raw="0"
      arguments[1]: CallExpression[60,70]
        callee: Identifier[60,65] name="truth"
        arguments: Identifier[66,69] name="NaN"
      arguments[2]: CallExpression[72,127]
        callee: Identifier[72,77] name="truth"
        arguments: ObjectExpression[78,126]
          properties: Property[80,124] method kind="init"
            key: Identifier[80,87] name="valueOf"
            value: FunctionExpression[87,124]
              body: BlockStatement[90,124]
                body[0]: ExpressionStatement[92,112]
                  expression: CallExpression[92,111]
                    callee: MemberExpression[92,103]
                      object: Identifier[92,99] name="console"
                      property: Identifier[100,103] name="log"
                    arguments: Literal[104,110] value="read" raw="\"read\""
                body[1]: ReturnStatement[113,122]
                  argument: Literal[120,121] value=1 raw="1"
  body[2]: TryStatement[130,193]
    block: BlockStatement[134,149]
      body: ExpressionStatement[137,147]
        expression: CallExpression[137,146]
          callee: Identifier[137,142] name="truth"
          arguments: Literal[143,145] value=1n raw="1n"
    handler: CatchClause[150,193]
      param: Identifier[157,162] name="error"
      body: BlockStatement[164,193]
        body: ExpressionStatement[167,191]
          expression: CallExpression[167,190]
            callee: MemberExpression[167,178]
              object: Identifier[167,174] name="console"
              property: Identifier[175,178] name="log"
            arguments: MemberExpression[179,189]
              object: Identifier[179,184] name="error"
              property: Identifier[185,189] name="name"
```

## prints {"mode":"beautify"}: code

```
function truth(x) {
  return !!- +x;
}
console.log(
  truth(-0),
  truth(NaN),
  truth(
    {
      valueOf() {
        console.log("read");
        return 1;
      }
    }
  )
);
try {
  truth(1n);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function truth(x){return!!-+x}console.log(truth(-0),truth(NaN),truth({valueOf(){console.log("read");return 1}}));try{truth(1n)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function truth(x){return!!+x}console.log(truth(-0),truth(NaN),truth({valueOf:()=>(console.log("read"),1)}));try{truth(1n)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function truth(x) {
	return !!-+x;
}
console.log(truth(-0), truth(NaN), truth({ valueOf() { console.log("read"); return 1; } }));
try {
	truth(1n);
} catch (error) {
	console.log(error.name);
}

```
