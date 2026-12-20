## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] string[19,24|20,23]="foo" end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExportNamedDeclaration[0,24]
    declaration: VariableDeclaration[7,24] kind="const"
      declarations: VariableDeclarator[13,24]
        id: Identifier[13,16] name="foo"
        init: Literal[19,24] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export const foo = "foo";
```

## prints {"mode":"minify"}: code

```
export const foo="foo";
```

## prints {"mode":"copy"}: code

```
export const foo = "foo"
```
