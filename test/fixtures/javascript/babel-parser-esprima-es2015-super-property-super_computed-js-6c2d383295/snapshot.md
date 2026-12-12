## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[24,25] ([25,26] )[26,27] {[28,29] return[38,44] super[45,50] [[50,51] num[51,52] ][52,53] }[58,59] }[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ClassDeclaration[0,61]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,61]
      body: MethodDefinition[24,59] kind="method"
        key: Identifier[24,25] name="X"
        value: FunctionExpression[25,59]
          body: BlockStatement[28,59]
            body: ReturnStatement[38,53]
              argument: MemberExpression[45,53] computed
                object: Super[45,50]
                property: Literal[51,52] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  X() {
    return super[1];
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{X(){return super[1]}}
```

## prints {"mode":"copy"}: code

```
class A extends B {
    X() {
        return super[1]
    }
}

```
