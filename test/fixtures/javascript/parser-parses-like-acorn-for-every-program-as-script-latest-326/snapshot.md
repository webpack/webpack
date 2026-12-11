## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,21] =[22,23] ([24,25] )[25,26] =>[27,29] super[30,35] .[35,36] name[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,39]
      body: PropertyDefinition[20,37]
        key: Identifier[20,21] name="m"
        value: ArrowFunctionExpression[24,37] expression
          body: MemberExpression[30,37]
            object: Super[30,35]
            property: Identifier[36,37] name="x"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  m=() => super.x;
}
```

## prints {"mode":"minify"}: code

```
class A extends B{m=()=>super.x}
```

## prints {"mode":"copy"}: code

```
class A extends B { m = () => super.x }
```
