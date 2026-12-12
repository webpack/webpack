## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[24,25] ([25,26] )[26,27] {[28,29] return[38,44] super[45,50] .[50,51] name[51,52] }[57,58] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ClassDeclaration[0,60]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,60]
      body: MethodDefinition[24,58] kind="method"
        key: Identifier[24,25] name="X"
        value: FunctionExpression[25,58]
          body: BlockStatement[28,58]
            body: ReturnStatement[38,52]
              argument: MemberExpression[45,52]
                object: Super[45,50]
                property: Identifier[51,52] name="y"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  X() {
    return super.y;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{X(){return super.y}}
```

## prints {"mode":"copy"}: code

```
class A extends B {
    X() {
        return super.y
    }
}

```
