## tokenizes: tokens

```
comment[0,25|2,25|0,2]#! import[27,33] {[34,35] name[35,40] }[40,41] name[42,46] string[47,55|48,54]="foobar" ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ImportDeclaration[27,56]
    specifiers: ImportSpecifier[35,40]
      imported: Identifier[35,40] name="spawn"
      local: Identifier[35,40] name="spawn"
    source: Literal[47,55] value="foobar" raw="'foobar'"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env babel-node
import { spawn } from "foobar";
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env babel-node
import{spawn}from"foobar";
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env babel-node

import {spawn} from 'foobar';

```
