## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] for[22,25] ([26,27] const[27,32] name[33,34] name[35,37] name[38,39] )[39,40] {[41,42] if[43,45] ([46,47] name[47,48] </>/<=/>=[49,50] num[51,52] )[52,53] continue[54,62] ;[62,63] if[64,66] ([67,68] name[68,69] </>/<=/>=[70,71] num[72,73] )[73,74] {[75,76] continue[77,85] }[86,87] name[88,89] ([89,90] name[90,91] )[91,92] }[93,94] if[95,97] ([98,99] name[99,100] )[100,101] return[102,108] ;[108,109] if[110,112] ([113,114] name[114,115] =[116,117] name[118,119] ,[119,120] name[121,122] )[122,123] return[124,130] ;[130,131] if[132,134] ([135,136] name[136,137] ??[138,140] name[141,142] )[142,143] return[144,150] ;[150,151] if[152,154] ([155,156] name[156,157] )[157,158] name[159,165] ([165,166] )[166,167] ;[167,168] name[169,170] ([170,171] )[171,172] }[173,174] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body: FunctionDeclaration[0,174]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    body: BlockStatement[20,174]
      body[0]: ForOfStatement[22,94]
        left: VariableDeclaration[27,34] kind="const"
          declarations: VariableDeclarator[33,34]
            id: Identifier[33,34] name="t"
        right: Identifier[38,39] name="a"
        body: BlockStatement[41,94]
          body[0]: IfStatement[43,63]
            test: BinaryExpression[47,52] operator="<"
              left: Identifier[47,48] name="t"
              right: Literal[51,52] value=1 raw="1"
            consequent: ContinueStatement[54,63]
          body[1]: IfStatement[64,87]
            test: BinaryExpression[68,73] operator=">"
              left: Identifier[68,69] name="t"
              right: Literal[72,73] value=9 raw="9"
            consequent: BlockStatement[75,87]
              body: ContinueStatement[77,85]
          body[2]: ExpressionStatement[88,92]
            expression: CallExpression[88,92]
              callee: Identifier[88,89] name="g"
              arguments: Identifier[90,91] name="t"
      body[1]: IfStatement[95,109]
        test: Identifier[99,100] name="a"
        consequent: ReturnStatement[102,109]
      body[2]: IfStatement[110,131]
        test: SequenceExpression[114,122]
          expressions[0]: AssignmentExpression[114,119] operator="="
            left: Identifier[114,115] name="b"
            right: Identifier[118,119] name="c"
          expressions[1]: Identifier[121,122] name="b"
        consequent: ReturnStatement[124,131]
      body[3]: IfStatement[132,151]
        test: LogicalExpression[136,142] operator="??"
          left: Identifier[136,137] name="a"
          right: Identifier[141,142] name="b"
        consequent: ReturnStatement[144,151]
      body[4]: IfStatement[152,168]
        test: Identifier[156,157] name="c"
        consequent: ExpressionStatement[159,168]
          expression: CallExpression[159,167]
            callee: Identifier[159,165] name="break_"
      body[5]: ExpressionStatement[169,172]
        expression: CallExpression[169,172]
          callee: Identifier[169,170] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c) {
  for (const t of a) {
    if (t < 1) continue;
    if (t > 9) {
      continue;
    }
    g(t);
  }
  if (a) return;
  if (b = c, b) return;
  if (a ?? b) return;
  if (c) break_();
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b,c){for(const t of a){if(t<1)continue;if(t>9){continue}g(t)}if(a)return;if(b=c,b)return;if(a??b)return;if(c)break_();g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(t,f,n){for(let f of t)if(!(f<1||f>9))g(f);if(t||(f=n)||(t??f))return;if(n)break_();g()}
```

## prints {"mode":"copy"}: code

```
function f(a, b, c) { for (const t of a) { if (t < 1) continue; if (t > 9) { continue } g(t) } if (a) return; if (b = c, b) return; if (a ?? b) return; if (c) break_(); g() }
```
