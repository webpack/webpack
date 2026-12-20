## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,15] =[16,17] string[18,23|19,22]="bar" ;[23,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,26]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,26]
      body: PropertyDefinition[12,24]
        key: Identifier[12,15] name="foo"
        value: Literal[18,23] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
class Foo {
  foo="bar";
}
```

## prints {"mode":"minify"}: code

```
class Foo{foo="bar"}
```

## prints {"mode":"copy"}: code

```
class Foo { foo = "bar"; }
```
