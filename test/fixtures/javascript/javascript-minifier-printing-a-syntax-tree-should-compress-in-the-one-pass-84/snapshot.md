## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] num[20,21] }[21,22] function[22,30] name[31,32] ([32,33] )[33,34] {[34,35] name[35,42] .[42,43] name[43,46] ([46,47] name[47,48] ([48,49] )[49,50] )[50,51] }[51,52] name[52,53] ([53,54] )[54,55] ;[55,56] function[56,64] name[65,66] ([66,67] )[67,68] {[68,69] return[69,75] num[76,77] }[77,78] name[78,85] .[85,86] name[86,89] ([89,90] name[90,91] ([91,92] )[92,93] ,[93,94] name[94,95] ([95,96] )[96,97] )[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="c"
    body: BlockStatement[12,22]
      body: ReturnStatement[13,21]
        argument: Literal[20,21] value=1 raw="1"
  body[1]: FunctionDeclaration[22,52]
    id: Identifier[31,32] name="p"
    body: BlockStatement[34,52]
      body: ExpressionStatement[35,51]
        expression: CallExpression[35,51]
          callee: MemberExpression[35,46]
            object: Identifier[35,42] name="console"
            property: Identifier[43,46] name="log"
          arguments: CallExpression[47,50]
            callee: Identifier[47,48] name="c"
  body[2]: ExpressionStatement[52,56]
    expression: CallExpression[52,55]
      callee: Identifier[52,53] name="p"
  body[3]: FunctionDeclaration[56,78]
    id: Identifier[65,66] name="u"
    body: BlockStatement[68,78]
      body: ReturnStatement[69,77]
        argument: Literal[76,77] value=2 raw="2"
  body[4]: ExpressionStatement[78,98]
    expression: CallExpression[78,98]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments[0]: CallExpression[90,93]
        callee: Identifier[90,91] name="u"
      arguments[1]: CallExpression[94,97]
        callee: Identifier[94,95] name="u"
```

## prints {"mode":"beautify"}: code

```
function c() {
  return 1;
}
function p() {
  console.log(c());
}
p();
function u() {
  return 2;
}
console.log(u(), u());
```

## prints {"mode":"minify"}: code

```
function c(){return 1}function p(){console.log(c())}p();function u(){return 2}console.log(u(),u());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(1),console.log(2,2);
```

## prints {"mode":"copy"}: code

```
function c(){return 1}function p(){console.log(c())}p();function u(){return 2}console.log(u(),u())
```
