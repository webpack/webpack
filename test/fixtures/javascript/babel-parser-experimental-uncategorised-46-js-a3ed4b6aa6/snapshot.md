## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,18] name[19,22] =[23,24] string[25,30|26,29]="bar" ;[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,33]
      body: PropertyDefinition[12,31] static
        key: Identifier[19,22] name="foo"
        value: Literal[25,30] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static foo="bar";
}
```

## prints {"mode":"minify"}: code

```
class Foo{static foo="bar"}
```

## prints {"mode":"copy"}: code

```
class Foo { static foo = "bar"; }
```
