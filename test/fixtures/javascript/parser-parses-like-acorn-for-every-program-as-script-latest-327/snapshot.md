## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,26] {[27,28] super[29,34] .[34,35] name[35,36] }[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,40]
      body: StaticBlock[20,38]
        body: ExpressionStatement[29,36]
          expression: MemberExpression[29,36]
            object: Super[29,34]
            property: Identifier[35,36] name="x"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  static {
    super.x;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{static{super.x}}
```

## prints {"mode":"copy"}: code

```
class A extends B { static { super.x } }
```
