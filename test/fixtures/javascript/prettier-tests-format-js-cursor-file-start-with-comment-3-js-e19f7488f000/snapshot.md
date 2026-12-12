## tokenizes: tokens

```
comment[0,40|2,40|0,2]// comment[41,118|43,118|41,43]// import[119,125] {[126,127] }[129,130] name[131,135] string[136,140|137,139]="fs" end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body: ImportDeclaration[119,140]
    source: Literal[136,140] value="fs" raw="\"fs\""
```

## prints {"mode":"beautify"}: code

```
import "fs";
```

## prints {"mode":"minify"}: code

```
import"fs";
```

## prints {"mode":"copy"}: code

```
// All messages are represented in JSON.
// So, the prettier.py controls a subprocess which spawns "node {this_file}".
import {  } from "fs"

```
