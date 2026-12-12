## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] ;[9,10] export[11,17] {[18,19] }[19,20] name[21,25] string[26,29|27,28]="." ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExportNamedDeclaration[0,10]
  body[1]: ExportNamedDeclaration[11,30]
    source: Literal[26,29] value="." raw="\".\""
```

## prints {"mode":"beautify"}: code

```
export {};
export {} from ".";
```

## prints {"mode":"minify"}: code

```
export{};export{}from".";
```

## prints {"mode":"copy"}: code

```
export {};
export {} from ".";

```
