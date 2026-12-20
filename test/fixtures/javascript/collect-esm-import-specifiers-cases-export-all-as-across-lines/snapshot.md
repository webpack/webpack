## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[13,15] name[16,20] string[21,26|22,25]="./a" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportAllDeclaration[0,27]
    exported: Identifier[13,15] name="ns"
    source: Literal[21,26] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export * as ns from "./a";
```

## prints {"mode":"minify"}: code

```
export*as ns from"./a";
```

## prints {"mode":"copy"}: code

```
export * as
	ns
from "./a";
```
