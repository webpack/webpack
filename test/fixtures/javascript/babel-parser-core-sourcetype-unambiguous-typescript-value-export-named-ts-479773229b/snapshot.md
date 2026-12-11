## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] name[15,19] string[20,25|21,24]="bar" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportNamedDeclaration[0,26]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="Foo"
      exported: Identifier[9,12] name="Foo"
    source: Literal[20,25] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
export { Foo } from "bar";
```

## prints {"mode":"minify"}: code

```
export{Foo}from"bar";
```

## prints {"mode":"copy"}: code

```
export { Foo } from "bar";

```
