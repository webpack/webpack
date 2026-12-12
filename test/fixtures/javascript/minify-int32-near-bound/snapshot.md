## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] ([21,22] ([22,23] name[23,24] |[24,25] num[25,26] )[26,27] +/-[27,28] num[28,44] )[44,45] +/-[45,46] num[46,62] }[62,63] name[63,70] .[70,71] name[71,74] ([74,75] name[75,76] ([76,77] num[77,78] )[78,79] )[79,80] ;[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,63]
      body: ReturnStatement[14,62]
        argument: BinaryExpression[21,62] operator="-"
          left: BinaryExpression[22,44] operator="+"
            left: BinaryExpression[23,26] operator="|"
              left: Identifier[23,24] name="x"
              right: Literal[25,26] value=0 raw="0"
            right: Literal[28,44] value=9007199254740991 raw="9007199254740991"
          right: Literal[46,62] value=9007199254740991 raw="9007199254740991"
  body[1]: ExpressionStatement[63,81]
    expression: CallExpression[63,80]
      callee: MemberExpression[63,74]
        object: Identifier[63,70] name="console"
        property: Identifier[71,74] name="log"
      arguments: CallExpression[75,79]
        callee: Identifier[75,76] name="f"
        arguments: Literal[77,78] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return (x | 0) + 9007199254740991 - 9007199254740991;
}
console.log(f(2));
```

## prints {"mode":"minify"}: code

```
function f(x){return(x|0)+9007199254740991-9007199254740991}console.log(f(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){return(x|0)+9007199254740991-9007199254740991}console.log(f(2));
```

## prints {"mode":"copy"}: code

```
function f(x){return ((x|0)+9007199254740991)-9007199254740991}console.log(f(2));

```
