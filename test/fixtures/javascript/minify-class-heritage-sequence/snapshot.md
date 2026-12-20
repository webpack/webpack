## tokenizes: tokens

```
try[0,3] {[4,5] class[7,12] name[13,14] extends[15,22] ([23,24] num[24,25] ,[25,26] ([27,28] )[28,29] =>[30,32] {[33,34] }[34,35] )[35,36] {[37,38] }[38,39] name[41,48] .[48,49] name[49,52] ([52,53] name[53,54] )[54,55] ;[55,56] }[57,58] catch[59,64] ([65,66] name[66,71] )[71,72] {[73,74] name[76,83] .[83,84] name[84,87] ([87,88] name[88,93] .[93,94] name[94,98] )[98,99] ;[99,100] }[101,102] name[103,110] .[110,111] name[111,114] ([114,115] new[115,118] ([119,120] class[120,125] extends[126,133] ([134,135] name[135,142] .[142,143] name[143,146] ([146,147] string[147,153|148,152]="base" )[153,154] ,[154,155] class[156,161] {[162,163] }[163,164] )[164,165] {[166,167] }[167,168] )[168,169] ([169,170] )[170,171] )[171,172] ;[172,173] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body[0]: TryStatement[0,102]
    block: BlockStatement[4,58]
      body[0]: ClassDeclaration[7,39]
        id: Identifier[13,14] name="C"
        superClass: SequenceExpression[24,35]
          expressions[0]: Literal[24,25] value=0 raw="0"
          expressions[1]: ArrowFunctionExpression[27,35]
            body: BlockStatement[33,35]
        body: ClassBody[37,39]
      body[1]: ExpressionStatement[41,56]
        expression: CallExpression[41,55]
          callee: MemberExpression[41,52]
            object: Identifier[41,48] name="console"
            property: Identifier[49,52] name="log"
          arguments: Identifier[53,54] name="C"
    handler: CatchClause[59,102]
      param: Identifier[66,71] name="error"
      body: BlockStatement[73,102]
        body: ExpressionStatement[76,100]
          expression: CallExpression[76,99]
            callee: MemberExpression[76,87]
              object: Identifier[76,83] name="console"
              property: Identifier[84,87] name="log"
            arguments: MemberExpression[88,98]
              object: Identifier[88,93] name="error"
              property: Identifier[94,98] name="name"
  body[1]: ExpressionStatement[103,173]
    expression: CallExpression[103,172]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: NewExpression[115,171]
        callee: ClassExpression[120,168]
          superClass: SequenceExpression[135,164]
            expressions[0]: CallExpression[135,154]
              callee: MemberExpression[135,146]
                object: Identifier[135,142] name="console"
                property: Identifier[143,146] name="log"
              arguments: Literal[147,153] value="base" raw="\"base\""
            expressions[1]: ClassExpression[156,164]
              body: ClassBody[162,164]
          body: ClassBody[166,168]
```

## prints {"mode":"beautify"}: code

```
try {
  class C extends(0, () => {}){}
  console.log(C);
} catch (error) {
  console.log(error.name);
}
console.log(new class extends(console.log("base"), class {}){}());
```

## prints {"mode":"minify"}: code

```
try{class C extends(0,()=>{}){}console.log(C)}catch(error){console.log(error.name)}console.log(new class extends(console.log("base"),class{}){});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{class C extends(()=>{}){}console.log(C)}catch(error){console.log(error.name)}console.log(new class extends(console.log("base"),class{}){});
```

## prints {"mode":"copy"}: code

```
try {
	class C extends (0, () => {}) {}
	console.log(C);
} catch (error) {
	console.log(error.name);
}
console.log(new (class extends (console.log("base"), class {}) {})());

```
