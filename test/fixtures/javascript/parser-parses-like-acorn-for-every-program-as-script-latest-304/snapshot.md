## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] this[14,18] .[18,19] privateId[19,21|20,21]="b" ;[21,22] privateId[23,25|24,25]="b" =[26,27] num[28,29] ;[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,32]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,32]
      body[0]: PropertyDefinition[10,22]
        key: Identifier[10,11] name="a"
        value: MemberExpression[14,21]
          object: ThisExpression[14,18]
          property: PrivateIdentifier[19,21] name="b"
      body[1]: PropertyDefinition[23,30]
        key: PrivateIdentifier[23,25] name="b"
        value: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  a=this.#b;
  #b=1;
}
```

## prints {"mode":"minify"}: code

```
class A{a=this.#b;#b=1}
```

## prints {"mode":"copy"}: code

```
class A { a = this.#b; #b = 1; }
```
