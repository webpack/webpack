## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* class[6,11] name[12,15] {[15,16] comment[17,21|19,19|17,19]/* }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[6,23]
    id: Identifier[12,15] name="Foo"
    body: ClassBody[15,23]
```

## prints {"mode":"beautify"}: code

```
class Foo {}
```

## prints {"mode":"minify"}: code

```
class Foo{}
```

## prints {"mode":"copy"}: code

```
/* */ class Foo{
/**/
}

```
