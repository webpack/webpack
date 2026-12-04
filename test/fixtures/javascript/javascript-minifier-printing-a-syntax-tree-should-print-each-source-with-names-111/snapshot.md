## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
#!/usr/bin/env node
/* p */

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"minify","compress":false,"mangle":false,"wrap":"lib"}: code

```
(function(exports){})(typeof lib=="undefined"?lib={}:lib);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
#!/usr/bin/env node

```
