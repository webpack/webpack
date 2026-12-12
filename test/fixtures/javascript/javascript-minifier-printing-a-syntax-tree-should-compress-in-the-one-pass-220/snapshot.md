## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] +/-[19,20] name[20,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body: ReturnStatement[13,28]
        argument: UnaryExpression[19,28] prefix operator="-"
          argument: Identifier[20,28] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return -Infinity;
}
```

## prints {"mode":"minify"}: code

```
function f(){return-Infinity}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return-1/0}
```

## prints {"mode":"copy"}: code

```
function f(){return-Infinity}
```
