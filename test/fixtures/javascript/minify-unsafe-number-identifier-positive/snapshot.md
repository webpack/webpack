## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,24] .[24,25] name[25,28] ([28,29] name[29,35] ([35,36] name[36,37] )[37,38] )[38,39] }[39,40] name[40,47] .[47,48] name[48,52] =[52,53] name[53,57] ;[57,58] name[58,62] ([62,63] string[63,68|64,67]=" 2 " )[68,69] ;[69,70] name[70,74] ([74,75] null[75,79] )[79,80] ;[80,81] name[81,85] ([85,86] true[86,90] )[90,91] ;[91,92] name[92,96] ([96,97] void[97,101] num[102,103] )[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: FunctionDeclaration[0,40]
    id: Identifier[9,13] name="show"
    params: Identifier[14,15] name="x"
    body: BlockStatement[16,40]
      body: ExpressionStatement[17,39]
        expression: CallExpression[17,39]
          callee: MemberExpression[17,28]
            object: Identifier[17,24] name="console"
            property: Identifier[25,28] name="log"
          arguments: CallExpression[29,38]
            callee: Identifier[29,35] name="Number"
            arguments: Identifier[36,37] name="x"
  body[1]: ExpressionStatement[40,58]
    expression: AssignmentExpression[40,57] operator="="
      left: MemberExpression[40,52]
        object: Identifier[40,47] name="console"
        property: Identifier[48,52] name="keep"
      right: Identifier[53,57] name="show"
  body[2]: ExpressionStatement[58,70]
    expression: CallExpression[58,69]
      callee: Identifier[58,62] name="show"
      arguments: Literal[63,68] value=" 2 " raw="' 2 '"
  body[3]: ExpressionStatement[70,81]
    expression: CallExpression[70,80]
      callee: Identifier[70,74] name="show"
      arguments: Literal[75,79] raw="null"
  body[4]: ExpressionStatement[81,92]
    expression: CallExpression[81,91]
      callee: Identifier[81,85] name="show"
      arguments: Literal[86,90] value=true raw="true"
  body[5]: ExpressionStatement[92,104]
    expression: CallExpression[92,104]
      callee: Identifier[92,96] name="show"
      arguments: UnaryExpression[97,103] prefix operator="void"
        argument: Literal[102,103] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function show(x) {
  console.log(Number(x));
}
console.keep = show;
show(" 2 ");
show(null);
show(true);
show(void 0);
```

## prints {"mode":"minify"}: code

```
function show(x){console.log(Number(x))}console.keep=show;show(" 2 ");show(null);show(true);show(void 0);
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function show(x){console.log(+x)}console.keep=show;show(` 2 `);show(null);show(!0);show(void 0);
```

## prints {"mode":"copy"}: code

```
function show(x){console.log(Number(x))}console.keep=show;show(' 2 ');show(null);show(true);show(void 0)

```

## prints {"mode":"minify","compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"ecma":2020}: code

```
function show(x){console.log(+x)}console.keep=show;show(` 2 `);show(null);show(!0);show(void 0);
```
