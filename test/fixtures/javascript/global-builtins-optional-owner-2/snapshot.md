## tokenizes: tokens

```
([0,1] name[1,11] ?.[11,13] [[13,14] string[14,20|15,19]="Math" ][20,21] )[21,22] .[22,23] name[23,26] =[27,28] name[29,36] ;[36,37] name[38,45] .[45,46] name[46,49] ([49,50] name[50,54] .[54,55] name[55,58] ([58,59] +/-[59,60] num[60,61] )[61,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: MemberExpression[0,26]
        object: ChainExpression[1,21]
          expression: MemberExpression[1,21] computed optional
            object: Identifier[1,11] name="globalThis"
            property: Literal[14,20] value="Math" raw="'Math'"
        property: Identifier[23,26] name="abs"
      right: Identifier[29,36] name="patched"
  body[1]: ExpressionStatement[38,64]
    expression: CallExpression[38,63]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments: CallExpression[50,62]
        callee: MemberExpression[50,58]
          object: Identifier[50,54] name="Math"
          property: Identifier[55,58] name="abs"
        arguments: UnaryExpression[59,61] prefix operator="-"
          argument: Literal[60,61] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(globalThis?.["Math"]).abs = patched;
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
(globalThis?.["Math"]).abs=patched;console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
(globalThis?.['Math']).abs = patched; console.log(Math.abs(-1));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(globalThis?.Math).abs=patched,console.log(Math.abs(-1));
```
