## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] num[14,15] name[16,17] =[18,19] num[20,21] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,23]
      body[0]: PropertyDefinition[10,15]
        key: Identifier[10,11] name="a"
        value: Literal[14,15] value=1 raw="1"
      body[1]: PropertyDefinition[16,21]
        key: Identifier[16,17] name="b"
        value: Literal[20,21] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
class A {
  a=1;
  b=2;
}
```

## prints {"mode":"minify"}: code

```
class A{a=1;b=2}
```

## prints {"mode":"copy"}: code

```
class A { a = 1
b = 2 }
```
