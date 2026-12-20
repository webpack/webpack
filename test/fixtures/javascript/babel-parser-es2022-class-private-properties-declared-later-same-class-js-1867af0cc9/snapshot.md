## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] this[17,21] .[21,22] privateId[22,24|23,24]="y" ;[24,25] privateId[28,30|29,30]="y" ;[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body[0]: PropertyDefinition[12,25]
        key: PrivateIdentifier[12,14] name="x"
        value: MemberExpression[17,24]
          object: ThisExpression[17,21]
          property: PrivateIdentifier[22,24] name="y"
      body[1]: PropertyDefinition[28,31]
        key: PrivateIdentifier[28,30] name="y"
```

## prints {"mode":"beautify"}: code

```
class A {
  #x=this.#y;
  #y;
}
```

## prints {"mode":"minify"}: code

```
class A{#x=this.#y;#y}
```

## prints {"mode":"copy"}: code

```
class A {
  #x = this.#y;
  #y;
}
```
