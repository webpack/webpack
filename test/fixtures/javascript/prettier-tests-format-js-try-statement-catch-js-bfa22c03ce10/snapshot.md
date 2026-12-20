## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([12,13] comment[16,26|18,26|16,18]// name[29,32] )[33,34] {[35,36] }[36,37] try[39,42] {[43,44] }[44,45] catch[46,51] ([51,52] name[52,55] comment[56,65|58,65|56,58]// )[66,67] {[68,69] }[69,70] try[72,75] {[76,77] }[77,78] catch[79,84] ([84,85] comment[88,101|90,99|88,90]/* name[102,105] )[106,107] {[108,109] }[109,110] try[112,115] {[116,117] }[117,118] catch[119,124] ([124,125] name[128,131] comment[132,145|134,143|132,134]/* )[146,147] {[148,149] }[149,150] try[152,155] {[156,157] }[157,158] catch[159,164] ([164,165] name[168,171] comment[174,187|176,185|174,176]/* )[188,189] {[190,191] }[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: TryStatement[0,37]
    block: BlockStatement[4,6]
    handler: CatchClause[7,37]
      param: Identifier[29,32] name="foo"
      body: BlockStatement[35,37]
  body[1]: TryStatement[39,70]
    block: BlockStatement[43,45]
    handler: CatchClause[46,70]
      param: Identifier[52,55] name="foo"
      body: BlockStatement[68,70]
  body[2]: TryStatement[72,110]
    block: BlockStatement[76,78]
    handler: CatchClause[79,110]
      param: Identifier[102,105] name="foo"
      body: BlockStatement[108,110]
  body[3]: TryStatement[112,150]
    block: BlockStatement[116,118]
    handler: CatchClause[119,150]
      param: Identifier[128,131] name="foo"
      body: BlockStatement[148,150]
  body[4]: TryStatement[152,192]
    block: BlockStatement[156,158]
    handler: CatchClause[159,192]
      param: Identifier[168,171] name="foo"
      body: BlockStatement[190,192]
```

## prints {"mode":"beautify"}: code

```
try {} catch (foo) {}

try {} catch (foo) {}

try {} catch (foo) {}

try {} catch (foo) {}

try {} catch (foo) {}
```

## prints {"mode":"minify"}: code

```
try{}catch(foo){}try{}catch(foo){}try{}catch(foo){}try{}catch(foo){}try{}catch(foo){}
```

## prints {"mode":"copy"}: code

```
try {}
catch(
  // comment
  foo
) {}

try {}
catch(foo //comment
) {}

try {}
catch(
  /* comment */ foo
) {}

try {}
catch(
  foo /* comment */
) {}

try {}
catch(
  foo
  /* comment */
) {}

```
