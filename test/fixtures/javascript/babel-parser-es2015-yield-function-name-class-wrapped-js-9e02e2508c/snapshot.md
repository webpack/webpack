## tokenizes: tokens

```
function[0,8] *[8,9] name[10,14] ([14,15] )[15,16] {[17,18] class[23,28] name[29,30] {[31,32] *[32,33] name[33,38] ([38,39] )[39,40] {[41,42] }[42,43] }[43,44] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,46] generator
    id: Identifier[10,14] name="wrap"
    body: BlockStatement[17,46]
      body: ClassDeclaration[23,44]
        id: Identifier[29,30] name="A"
        body: ClassBody[31,44]
          body: MethodDefinition[32,43] kind="method"
            key: Identifier[33,38] name="yield"
            value: FunctionExpression[38,43] generator
              body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
function* wrap() {
  class A {
    * yield() {}
  }
}
```

## prints {"mode":"minify"}: code

```
function*wrap(){class A{*yield(){}}}
```

## prints {"mode":"copy"}: code

```
function* wrap() {
    class A {*yield() {}}
}

```
