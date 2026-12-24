## tokenizes: tokens

```
([0,1] name[1,11] ?.[11,13] name[13,17] )[17,18] .[18,19] name[19,22] =[23,24] name[25,32] ;[32,33] name[34,41] .[41,42] name[42,45] ([45,46] name[46,50] .[50,51] name[51,54] ([54,55] +/-[55,56] num[56,57] )[57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: AssignmentExpression[0,32] operator="="
      left: MemberExpression[0,22]
        object: ChainExpression[1,17]
          expression: MemberExpression[1,17] optional
            object: Identifier[1,11] name="globalThis"
            property: Identifier[13,17] name="Math"
        property: Identifier[19,22] name="abs"
      right: Identifier[25,32] name="patched"
  body[1]: ExpressionStatement[34,60]
    expression: CallExpression[34,59]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments: CallExpression[46,58]
        callee: MemberExpression[46,54]
          object: Identifier[46,50] name="Math"
          property: Identifier[51,54] name="abs"
        arguments: UnaryExpression[55,57] prefix operator="-"
          argument: Literal[56,57] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(globalThis?.Math).abs = patched;
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
(globalThis?.Math).abs=patched;console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
(globalThis?.Math).abs = patched; console.log(Math.abs(-1));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(globalThis?.Math).abs=patched,console.log(Math.abs(-1));
```
