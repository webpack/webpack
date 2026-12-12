## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] ([16,17] num[17,18] )[18,19] )[19,20] name[20,21] ([21,22] )[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,24]
      body: IfStatement[13,23]
        test: Literal[17,18] value=0 raw="0"
        consequent: ExpressionStatement[20,23]
          expression: CallExpression[20,23]
            callee: Identifier[20,21] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (0) g();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(0)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f(){if((0))g()}
```
