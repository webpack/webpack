## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* import[7,13] comment[14,21|16,19|14,16]/* name[22,28] comment[29,36|31,34|29,31]/* name[37,38] comment[39,46|41,44|39,41]/* name[47,51] comment[52,59|54,57|52,54]/* string[60,63|61,62]="x" comment[64,71|66,69|64,66]/* ;[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ImportDeclaration[7,72] phase="source"
    specifiers: ImportDefaultSpecifier[37,38]
      local: Identifier[37,38] name="x"
    source: Literal[60,63] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import source x from "x";
```

## prints {"mode":"minify"}: code

```
import source x from"x";
```

## prints {"mode":"copy"}: code

```
/* 0 */import /* 1 */ source /* 2 */ x /* 3 */ from /* 4 */ "x" /* 5 */;

```
