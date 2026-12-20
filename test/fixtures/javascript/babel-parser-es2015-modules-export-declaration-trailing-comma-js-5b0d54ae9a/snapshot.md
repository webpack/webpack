## tokenizes: tokens

```
export[0,6] {[7,8] comment[11,20|13,18|11,13]/* name[21,24] comment[27,36|29,34|27,29]/* ,[36,37] comment[40,51|42,49|40,42]/* }[52,53] comment[54,64|56,62|54,56]/* name[65,69] string[70,75|71,74]="foo" ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: ExportNamedDeclaration[0,76]
    specifiers: ExportSpecifier[21,24]
      local: Identifier[21,24] name="Foo"
      exported: Identifier[21,24] name="Foo"
    source: Literal[70,75] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { Foo } from "foo";
```

## prints {"mode":"minify"}: code

```
export{Foo}from"foo";
```

## prints {"mode":"copy"}: code

```
export {
  /* One */ Foo
  /* Two */,
  /* Three */
} /* Four */ from "foo";

```
