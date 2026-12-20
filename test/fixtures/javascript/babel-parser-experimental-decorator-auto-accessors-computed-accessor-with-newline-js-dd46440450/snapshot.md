## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,22] [[25,26] string[26,31|27,30]="bar" ][31,32] ;[32,33] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ClassDeclaration[0,35]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,35]
      body[0]: PropertyDefinition[14,22]
        key: Identifier[14,22] name="accessor"
      body[1]: PropertyDefinition[25,33] computed
        key: Literal[26,31] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
class Foo {
  accessor;
  ["bar"];
}
```

## prints {"mode":"minify"}: code

```
class Foo{accessor;["bar"]}
```

## prints {"mode":"copy"}: code

```
class Foo {
  accessor
  ["bar"];
}

```
