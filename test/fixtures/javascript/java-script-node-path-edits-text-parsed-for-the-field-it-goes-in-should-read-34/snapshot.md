## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,9] =[9,10] name[10,11] }[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ClassDeclaration[0,12]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,12]
      body: PropertyDefinition[8,11]
        key: Identifier[8,9] name="x"
        value: Identifier[10,11] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  x=a;
}
```

## prints {"mode":"minify"}: code

```
class A{x=a}
```

## prints {"mode":"copy"}: code

```
class A{x=a}
```
