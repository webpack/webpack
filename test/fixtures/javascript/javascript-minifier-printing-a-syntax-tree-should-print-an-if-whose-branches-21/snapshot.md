## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] ([19,20] class[20,25] {[25,26] }[26,27] )[27,28] .[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] else[33,37] ([37,38] class[38,43] {[43,44] }[44,45] )[45,46] .[46,47] name[47,48] ([48,49] )[49,50] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,51]
      body: IfStatement[14,50]
        test: Identifier[17,18] name="v"
        consequent: ExpressionStatement[19,33]
          expression: CallExpression[19,32]
            callee: MemberExpression[19,30]
              object: ClassExpression[20,27]
                body: ClassBody[25,27]
              property: Identifier[29,30] name="a"
        alternate: ExpressionStatement[37,50]
          expression: CallExpression[37,50]
            callee: MemberExpression[37,48]
              object: ClassExpression[38,45]
                body: ClassBody[43,45]
              property: Identifier[47,48] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(v) {
  if (v) (class {}).a(); else (class {}).a();
}
```

## prints {"mode":"minify"}: code

```
function f(v){if(v)(class{}).a();else(class{}).a()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(v){v?class{}.a():class{}.a()}
```

## prints {"mode":"copy"}: code

```
function f(v){if(v)(class{}).a();else(class{}).a()}
```
