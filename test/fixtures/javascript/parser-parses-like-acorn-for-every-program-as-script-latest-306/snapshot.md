## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] privateId[20,22|21,22]="a" =[23,24] super[25,30] .[30,31] name[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ClassDeclaration[0,35]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,35]
      body: PropertyDefinition[20,33]
        key: PrivateIdentifier[20,22] name="a"
        value: MemberExpression[25,32]
          object: Super[25,30]
          property: Identifier[31,32] name="b"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  #a=super.b;
}
```

## prints {"mode":"minify"}: code

```
class A extends B{#a=super.b}
```

## prints {"mode":"copy"}: code

```
class A extends B { #a = super.b; }
```
