## tokenizes: tokens

```
name[0,3] ([3,4] comment[4,14|6,12|4,6]/* `[15,16] template[16,47] `[47,48] )[48,49] ;[49,50] name[51,54] ([54,55] comment[55,65|57,63|55,57]/* `[66,67] template[67,100] `[100,101] )[101,102] ;[102,103] name[104,107] ([107,108] comment[108,118|110,116|108,110]/* `[119,120] template[120,144] `[144,145] )[145,146] ;[146,147] name[148,151] ([151,152] comment[152,162|154,160|152,154]/* `[163,164] template[164,190] `[190,191] )[191,192] ;[192,193] name[194,197] ([197,198] comment[198,211|200,209|198,200]/* `[212,213] template[213,234] `[234,235] )[235,236] ;[236,237] name[238,241] ([241,242] comment[242,251|244,249|242,244]/* name[252,255] `[255,256] template[256,269] `[269,270] )[270,271] ;[271,272] const[273,278] name[279,280] =[281,282] name[283,284] =>[285,287] comment[288,298|290,296|288,290]/* `[299,300] template[300,331] `[331,332] const[333,338] name[339,340] =[341,342] name[343,344] =>[345,347] comment[348,358|350,356|348,350]/* `[359,360] template[360,393] `[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: ExpressionStatement[0,50]
    expression: CallExpression[0,49]
      callee: Identifier[0,3] name="foo"
      arguments: TemplateLiteral[15,48]
        quasis: TemplateElement[16,47] value={"raw":"<!-- bar1 --> bar <!-- bar2 -->","cooked":"<!-- bar1 --> bar <!-- bar2 -->"} tail
  body[1]: ExpressionStatement[51,103]
    expression: CallExpression[51,102]
      callee: Identifier[51,54] name="foo"
      arguments: TemplateLiteral[66,101]
        quasis: TemplateElement[67,100] value={"raw":" <!-- bar1 --> bar <!-- bar2 --> ","cooked":" <!-- bar1 --> bar <!-- bar2 --> "} tail
  body[2]: ExpressionStatement[104,147]
    expression: CallExpression[104,146]
      callee: Identifier[104,107] name="foo"
      arguments: TemplateLiteral[119,145]
        quasis: TemplateElement[120,144] value={"raw":"<div><p>bar</p>foo</div>","cooked":"<div><p>bar</p>foo</div>"} tail
  body[3]: ExpressionStatement[148,193]
    expression: CallExpression[148,192]
      callee: Identifier[148,151] name="foo"
      arguments: TemplateLiteral[163,191]
        quasis: TemplateElement[164,190] value={"raw":" <div><p>bar</p>foo</div> ","cooked":" <div><p>bar</p>foo</div> "} tail
  body[4]: ExpressionStatement[194,237]
    expression: CallExpression[194,236]
      callee: Identifier[194,197] name="foo"
      arguments: TemplateLiteral[212,235]
        quasis: TemplateElement[213,234] value={"raw":"query { foo { bar } }","cooked":"query { foo { bar } }"} tail
  body[5]: ExpressionStatement[238,272]
    expression: CallExpression[238,271]
      callee: Identifier[238,241] name="foo"
      arguments: TaggedTemplateExpression[252,270]
        tag: Identifier[252,255] name="css"
        quasi: TemplateLiteral[255,270]
          quasis: TemplateElement[256,269] value={"raw":"color:magenta","cooked":"color:magenta"} tail
  body[6]: VariableDeclaration[273,332] kind="const"
    declarations: VariableDeclarator[279,332]
      id: Identifier[279,280] name="a"
      init: ArrowFunctionExpression[283,332] expression
        params: Identifier[283,284] name="b"
        body: TemplateLiteral[299,332]
          quasis: TemplateElement[300,331] value={"raw":"<!-- bar1 --> bar <!-- bar2 -->","cooked":"<!-- bar1 --> bar <!-- bar2 -->"} tail
  body[7]: VariableDeclaration[333,394] kind="const"
    declarations: VariableDeclarator[339,394]
      id: Identifier[339,340] name="c"
      init: ArrowFunctionExpression[343,394] expression
        params: Identifier[343,344] name="b"
        body: TemplateLiteral[359,394]
          quasis: TemplateElement[360,393] value={"raw":" <!-- bar1 --> bar <!-- bar2 --> ","cooked":" <!-- bar1 --> bar <!-- bar2 --> "} tail
```

## prints {"mode":"beautify"}: code

```
foo(`\x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e`);
foo(` \x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e `);
foo(`<div><p>bar</p>foo</div>`);
foo(` <div><p>bar</p>foo</div> `);
foo(`query { foo { bar } }`);
foo(css`color:magenta`);
const a = (b) => `\x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e`;
const c = (b) => ` \x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e `;
```

## prints {"mode":"minify"}: code

```
foo(`\x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e`);foo(` \x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e `);foo(`<div><p>bar</p>foo</div>`);foo(` <div><p>bar</p>foo</div> `);foo(`query { foo { bar } }`);foo(css`color:magenta`);const a=b=>`\x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e`;const c=b=>` \x3c!-- bar1 --\x3e bar \x3c!-- bar2 --\x3e `;
```

## prints {"mode":"copy"}: code

```
foo(/* HTML */ `<!-- bar1 --> bar <!-- bar2 -->`);
foo(/* HTML */ ` <!-- bar1 --> bar <!-- bar2 --> `);
foo(/* HTML */ `<div><p>bar</p>foo</div>`);
foo(/* HTML */ ` <div><p>bar</p>foo</div> `);
foo(/* GraphQL */ `query { foo { bar } }`);
foo(/* ... */ css`color:magenta`);
const a = b => /* HTML */ `<!-- bar1 --> bar <!-- bar2 -->`
const c = b => /* HTML */ ` <!-- bar1 --> bar <!-- bar2 --> `

```
