## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* import[24,30] string[31,36|32,35]="./a" ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ImportDeclaration[24,37]
    source: Literal[31,36] value="./a" raw="\"./a\""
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
/** import "./nope" **/ import "./a";
```
