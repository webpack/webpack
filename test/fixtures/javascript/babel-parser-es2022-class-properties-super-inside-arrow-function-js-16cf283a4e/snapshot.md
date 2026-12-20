## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[22,25] =[26,27] ([28,29] )[29,30] =>[31,33] super[34,39] .[39,40] name[40,41] ([41,42] )[42,43] ;[43,44] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ClassDeclaration[0,46]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,46]
      body: PropertyDefinition[22,44]
        key: Identifier[22,25] name="foo"
        value: ArrowFunctionExpression[28,43] expression
          body: CallExpression[34,43]
            callee: MemberExpression[34,41]
              object: Super[34,39]
              property: Identifier[40,41] name="x"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  foo=() => super.x();
}
```

## prints {"mode":"minify"}: code

```
class A extends B{foo=()=>super.x()}
```

## prints {"mode":"copy"}: code

```
class A extends B {
  foo = () => super.x();
}

```
