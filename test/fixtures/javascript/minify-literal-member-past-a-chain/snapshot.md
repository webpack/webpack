## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] const[27,32] name[33,39] =[40,41] {[42,43] name[44,45] :[45,46] name[47,52] }[53,54] ;[54,55] return[57,63] delete[64,70] name[71,77] ?.[77,79] name[79,80] ;[80,81] }[82,83] function[84,92] name[93,100] ([100,101] name[101,106] )[106,107] {[108,109] return[111,117] delete[118,124] [[125,126] name[126,131] ][131,132] ?.[132,134] [[134,135] num[135,136] ][136,137] ;[137,138] }[139,140] function[141,149] name[150,160] ([160,161] )[161,162] {[163,164] return[166,172] typeof[173,179] {[180,181] name[182,183] :[183,184] name[185,199] }[200,201] ?.[201,203] name[203,204] ;[204,205] }[206,207] name[208,215] .[215,216] name[216,219] ([219,220] name[220,227] ([227,228] num[228,229] )[229,230] ,[230,231] name[232,239] ([239,240] )[240,241] ,[241,242] name[243,250] ([250,251] num[251,252] )[252,253] ,[253,254] name[255,262] ([262,263] )[263,264] )[264,265] ;[265,266] try[267,270] {[271,272] name[274,281] .[281,282] name[282,285] ([285,286] name[286,296] ([296,297] )[297,298] )[298,299] ;[299,300] }[301,302] catch[303,308] ([309,310] name[310,315] )[315,316] {[317,318] name[320,327] .[327,328] name[328,331] ([331,332] name[332,337] .[337,338] name[338,342] )[342,343] ;[343,344] }[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,16] name="deleted"
    params: Identifier[17,22] name="value"
    body: BlockStatement[24,83]
      body[0]: VariableDeclaration[27,55] kind="const"
        declarations: VariableDeclarator[33,54]
          id: Identifier[33,39] name="object"
          init: ObjectExpression[42,54]
            properties: Property[44,52] kind="init"
              key: Identifier[44,45] name="p"
              value: Identifier[47,52] name="value"
      body[1]: ReturnStatement[57,81]
        argument: UnaryExpression[64,80] prefix operator="delete"
          argument: ChainExpression[71,80]
            expression: MemberExpression[71,80] optional
              object: Identifier[71,77] name="object"
              property: Identifier[79,80] name="p"
  body[1]: FunctionDeclaration[84,140]
    id: Identifier[93,100] name="element"
    params: Identifier[101,106] name="value"
    body: BlockStatement[108,140]
      body: ReturnStatement[111,138]
        argument: UnaryExpression[118,137] prefix operator="delete"
          argument: ChainExpression[125,137]
            expression: MemberExpression[125,137] computed optional
              object: ArrayExpression[125,132]
                elements: Identifier[126,131] name="value"
              property: Literal[135,136] value=0 raw="0"
  body[2]: FunctionDeclaration[141,207]
    id: Identifier[150,160] name="undeclared"
    body: BlockStatement[163,207]
      body: ReturnStatement[166,205]
        argument: UnaryExpression[173,204] prefix operator="typeof"
          argument: ChainExpression[180,204]
            expression: MemberExpression[180,204] optional
              object: ObjectExpression[180,201]
                properties: Property[182,199] kind="init"
                  key: Identifier[182,183] name="p"
                  value: Identifier[185,199] name="undeclaredName"
              property: Identifier[203,204] name="p"
  body[3]: ExpressionStatement[208,266]
    expression: CallExpression[208,265]
      callee: MemberExpression[208,219]
        object: Identifier[208,215] name="console"
        property: Identifier[216,219] name="log"
      arguments[0]: CallExpression[220,230]
        callee: Identifier[220,227] name="deleted"
        arguments: Literal[228,229] value=1 raw="1"
      arguments[1]: CallExpression[232,241]
        callee: Identifier[232,239] name="deleted"
      arguments[2]: CallExpression[243,253]
        callee: Identifier[243,250] name="element"
        arguments: Literal[251,252] value=2 raw="2"
      arguments[3]: CallExpression[255,264]
        callee: Identifier[255,262] name="element"
  body[4]: TryStatement[267,346]
    block: BlockStatement[271,302]
      body: ExpressionStatement[274,300]
        expression: CallExpression[274,299]
          callee: MemberExpression[274,285]
            object: Identifier[274,281] name="console"
            property: Identifier[282,285] name="log"
          arguments: CallExpression[286,298]
            callee: Identifier[286,296] name="undeclared"
    handler: CatchClause[303,346]
      param: Identifier[310,315] name="error"
      body: BlockStatement[317,346]
        body: ExpressionStatement[320,344]
          expression: CallExpression[320,343]
            callee: MemberExpression[320,331]
              object: Identifier[320,327] name="console"
              property: Identifier[328,331] name="log"
            arguments: MemberExpression[332,342]
              object: Identifier[332,337] name="error"
              property: Identifier[338,342] name="name"
```

## prints {"mode":"beautify"}: code

```
function deleted(value) {
  const object = { p: value };
  return delete object?.p;
}
function element(value) {
  return delete [value]?.[0];
}
function undeclared() {
  return typeof { p: undeclaredName }?.p;
}
console.log(deleted(1), deleted(), element(2), element());
try {
  console.log(undeclared());
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function deleted(value){const object={p:value};return delete object?.p}function element(value){return delete[value]?.[0]}function undeclared(){return typeof{p:undeclaredName}?.p}console.log(deleted(1),deleted(),element(2),element());try{console.log(undeclared())}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
function deleted(value){return delete{p:value}.p}function element(value){return delete[value][0]}function undeclared(){return typeof{p:undeclaredName}.p}console.log(deleted(1),deleted(),element(2),element());try{console.log(undeclared())}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{},"mangle":true}: code

```
function deleted(p){return delete{p}.p}function element(e){return delete[e][0]}function undeclared(){return typeof{p:undeclaredName}.p}console.log(deleted(1),deleted(),element(2),element());try{console.log(undeclared())}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
function deleted(value) {
	const object = { p: value };
	return delete object?.p;
}
function element(value) {
	return delete [value]?.[0];
}
function undeclared() {
	return typeof { p: undeclaredName }?.p;
}
console.log(deleted(1), deleted(), element(2), element());
try {
	console.log(undeclared());
} catch (error) {
	console.log(error.name);
}

```
