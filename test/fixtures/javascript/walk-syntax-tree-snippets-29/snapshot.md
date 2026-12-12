## tokenizes: tokens

```
try[0,3] {[4,5] try[6,9] {[10,11] name[12,14] ([14,15] )[15,16] ;[16,17] }[18,19] catch[20,25] {[26,27] name[28,30] ([30,31] )[31,32] ;[32,33] }[34,35] }[36,37] catch[38,43] ([44,45] name[45,46] )[46,47] {[48,49] name[50,52] ([52,53] name[53,54] )[54,55] ;[55,56] }[57,58] name[59,61] ([61,62] num[62,63] &&[64,66] num[67,68] ,[68,69] num[70,71] ??[72,74] num[75,76] ,[76,77] null[78,82] ??[83,85] name[86,87] )[87,88] ;[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: TryStatement[0,58]
    block: BlockStatement[4,37]
      body: TryStatement[6,35]
        block: BlockStatement[10,19]
          body: ExpressionStatement[12,17]
            expression: CallExpression[12,16]
              callee: Identifier[12,14] name="fn"
        handler: CatchClause[20,35]
          body: BlockStatement[26,35]
            body: ExpressionStatement[28,33]
              expression: CallExpression[28,32]
                callee: Identifier[28,30] name="fn"
    handler: CatchClause[38,58]
      param: Identifier[45,46] name="e"
      body: BlockStatement[48,58]
        body: ExpressionStatement[50,56]
          expression: CallExpression[50,55]
            callee: Identifier[50,52] name="fn"
            arguments: Identifier[53,54] name="e"
  body[1]: ExpressionStatement[59,89]
    expression: CallExpression[59,88]
      callee: Identifier[59,61] name="fn"
      arguments[0]: LogicalExpression[62,68] operator="&&"
        left: Literal[62,63] value=1 raw="1"
        right: Literal[67,68] value=2 raw="2"
      arguments[1]: LogicalExpression[70,76] operator="??"
        left: Literal[70,71] value=0 raw="0"
        right: Literal[75,76] value=3 raw="3"
      arguments[2]: LogicalExpression[78,87] operator="??"
        left: Literal[78,82] raw="null"
        right: Identifier[86,87] name="x"
```

## prints {"mode":"beautify"}: code

```
try {
  try {
    fn();
  } catch {
    fn();
  }
} catch (e) {
  fn(e);
}
fn(1 && 2, 0 ?? 3, null ?? x);
```

## prints {"mode":"minify"}: code

```
try{try{fn()}catch{fn()}}catch(e){fn(e)}fn(1&&2,0??3,null??x);
```

## prints {"mode":"copy"}: code

```
try { try { fn(); } catch { fn(); } } catch (e) { fn(e); } fn(1 && 2, 0 ?? 3, null ?? x);
```
