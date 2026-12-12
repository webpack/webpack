## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="x" ;[21,22] name[25,31] privateId[32,34|33,34]="y" =[35,36] num[37,38] ;[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,41]
      body[0]: PropertyDefinition[12,22] static
        key: PrivateIdentifier[19,21] name="x"
      body[1]: PropertyDefinition[25,39] static
        key: PrivateIdentifier[32,34] name="y"
        value: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  static #x;
  static #y=1;
}
```

## prints {"mode":"minify"}: code

```
class A{static#x;static#y=1}
```

## prints {"mode":"copy"}: code

```
class A {
  static #x;
  static #y = 1;
}

```
