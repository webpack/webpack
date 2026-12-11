## tokenizes: tokens

```
class[0,5] name[6,11] extends[12,19] class[20,25] {[26,27] name[28,29] ([29,30] )[30,31] {[31,32] }[32,33] }[34,35] {[36,37] name[40,41] =[42,43] super[44,49] .[49,50] name[50,51] ([51,52] )[52,53] ;[53,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ClassDeclaration[0,56]
    id: Identifier[6,11] name="Fails"
    superClass: ClassExpression[20,35]
      body: ClassBody[26,35]
        body: MethodDefinition[28,33] kind="method"
          key: Identifier[28,29] name="c"
          value: FunctionExpression[29,33]
            body: BlockStatement[31,33]
    body: ClassBody[36,56]
      body: PropertyDefinition[40,54]
        key: Identifier[40,41] name="c"
        value: CallExpression[44,53]
          callee: MemberExpression[44,51]
            object: Super[44,49]
            property: Identifier[50,51] name="c"
```

## prints {"mode":"beautify"}: code

```
class Fails extends class {
  c() {}
} {
  c=super.c();
}
```

## prints {"mode":"minify"}: code

```
class Fails extends class{c(){}}{c=super.c()}
```

## prints {"mode":"copy"}: code

```
class Fails extends class { c(){} } {
  c = super.c();
}

```
