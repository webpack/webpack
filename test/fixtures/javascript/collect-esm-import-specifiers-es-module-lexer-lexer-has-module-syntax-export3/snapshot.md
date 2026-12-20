## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,21|15,20]="./foo" end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportAllDeclaration[0,21]
    source: Literal[14,21] value="./foo" raw="\"./foo\""
```

## prints {"mode":"beautify"}: code

```
export * from "./foo";
```

## prints {"mode":"minify"}: code

```
export*from"./foo";
```

## prints {"mode":"copy"}: code

```
export * from "./foo"
```
