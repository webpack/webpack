## tokenizes: tokens

```
comment[0,21|2,19|0,2]/* import[22,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ImportDeclaration[22,35]
    source: Literal[29,34] value="./a" raw="\"./a\""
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
/* import "./nope" */ import "./a";
```
