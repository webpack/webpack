## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] name[25,26] ([26,27] )[27,28] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body[0]: IfStatement[13,25]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
      body[1]: ExpressionStatement[25,28]
        expression: CallExpression[25,28]
          callee: Identifier[25,26] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return;
  y();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;y()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){x||y()}
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return;y()}

```
