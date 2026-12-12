## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] {[22,23] name[24,25] }[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,29]
      body: ReturnStatement[15,27]
        argument: ObjectExpression[22,27]
          properties: Property[24,25] shorthand kind="init"
            key: Identifier[24,25] name="a"
            value: Identifier[24,25] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return { a: a };
}
```

## prints {"mode":"minify"}: code

```
function f(){return{a:a}}
```

## prints {"mode":"copy"}: code

```
function f() { return { a } }
```
