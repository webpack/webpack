## tokenizes: tokens

```
comment[0,18|2,18|0,2]// import[19,25] string[26,31|27,30]="./a" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[19,32]
    source: Literal[26,31] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import "./a";
```

## prints {"mode":"minify"}: code

```
import"./a";
```

## prints {"mode":"copy"}: code

```
"// import \"./nope\"\rimport \"./a\";"
```
