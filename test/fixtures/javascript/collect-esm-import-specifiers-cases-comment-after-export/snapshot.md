## tokenizes: tokens

```
export[0,6] comment[7,14|9,12|7,9]/* *[15,16] name[17,21] string[22,27|23,26]="./a" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportAllDeclaration[0,28]
    source: Literal[22,27] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export * from "./a";
```

## prints {"mode":"minify"}: code

```
export*from"./a";
```

## prints {"mode":"copy"}: code

```
export /* c */ * from "./a";
```
