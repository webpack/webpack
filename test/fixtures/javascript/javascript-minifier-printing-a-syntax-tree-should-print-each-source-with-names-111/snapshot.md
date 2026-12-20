## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
#!/usr/bin/env node
/* p */

```

## prints {"mode":"minify","compress":false,"mangle":false,"wrap":"lib"}: code

```
(function(exports){})(typeof lib=="undefined"?lib={}:lib);
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
```
