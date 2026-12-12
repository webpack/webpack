## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] privateId[17,19|18,19]="a" =[20,21] name[22,23] .[23,24] privateId[24,26|25,26]="a" ;[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,29]
      body: PropertyDefinition[10,27] static
        key: PrivateIdentifier[17,19] name="a"
        value: MemberExpression[22,26]
          object: Identifier[22,23] name="A"
          property: PrivateIdentifier[24,26] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  static #a=A.#a;
}
```

## prints {"mode":"minify"}: code

```
class A{static#a=A.#a}
```

## prints {"mode":"copy"}: code

```
class A { static #a = A.#a; }
```
