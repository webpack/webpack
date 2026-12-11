## tokenizes: tokens

```
this[0,4] .[4,5] name[5,10] .[10,11] name[11,16] ([16,17] `[17,18] template[18,39]="\n\n Pattern matches " ${[39,41] name[41,46] }[46,47] template[47,48] ${[48,50] name[50,63] }[63,64] template[64,64] `[64,65] )[65,66] ;[66,67] this[68,72] .[72,73] name[73,78] .[78,79] name[79,84] ([84,85] `[88,89] template[89,110]="\n\n Pattern matches " ${[110,112] name[112,117] }[117,118] template[118,119] ${[119,121] name[121,134] }[134,135] template[135,135] `[135,136] )[137,138] ;[138,139] this[140,144] .[144,145] name[145,150] .[153,154] name[154,159] ([159,160] `[165,166] template[166,187]="\n\n Pattern matches " ${[187,189] name[189,194] }[194,195] template[195,196] ${[196,198] name[198,211] }[211,212] template[212,212] `[212,213] )[216,217] ;[217,218] this[220,224] .[224,225] name[225,230] .[230,231] name[231,236] ([236,237] `[237,238] template[238,259]="\n\n Pattern matches " ${[259,261] name[261,266] }[266,267] template[267,268] ${[268,270] name[270,283] }[283,284] template[284,300] `[300,301] )[301,302] ;[302,303] this[305,309] .[309,310] name[310,315] .[315,316] name[316,321] ([321,322] `[325,326] template[326,347]="\n\n Pattern matches " ${[347,349] name[349,354] }[354,355] template[355,356] ${[356,358] name[358,371] }[371,372] template[372,388] `[388,389] )[390,391] ;[391,392] this[394,398] .[398,399] name[399,404] .[404,405] name[405,410] ([410,411] `[411,412] template[412,436]="\n  \n\n Pattern matches " ${[436,438] name[438,443] }[443,444] template[444,445] ${[445,447] name[447,460] }[460,461] template[461,478] `[478,479] )[479,480] ;[480,481] ([484,485] )[485,486] =>[487,489] `[490,491] template[491,496] `[496,497] ;[497,498] ([500,501] )[501,502] =>[503,505] `[508,509] template[509,518] `[518,519] ;[519,520] comment[523,574|525,574|523,525]// name[575,584] _=[585,587] `[588,589] template[589,589] ${[589,591] name[591,599] ([599,600] {[600,601] class[602,607] :[607,608] string[609,625|610,624]="reply-to-glyph" }[626,627] )[627,628] }[628,629] template[629,629] `[629,630] ;[630,631] end=632
```

## parses: tree

```
Program[0,632] sourceType="module"
  body[0]: ExpressionStatement[0,67]
    expression: CallExpression[0,66]
      callee: MemberExpression[0,16]
        object: MemberExpression[0,10]
          object: ThisExpression[0,4]
          property: Identifier[5,10] name="_pipe"
        property: Identifier[11,16] name="write"
      arguments: TemplateLiteral[17,65]
        quasis[0]: TemplateElement[18,39] value={"raw":"\\n\\n Pattern matches ","cooked":"\n\n Pattern matches "}
        quasis[1]: TemplateElement[47,48] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[64,64] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[41,46] name="total"
        expressions[1]: Identifier[50,63] name="pluralizeTest"
  body[1]: ExpressionStatement[68,139]
    expression: CallExpression[68,138]
      callee: MemberExpression[68,84]
        object: MemberExpression[68,78]
          object: ThisExpression[68,72]
          property: Identifier[73,78] name="_pipe"
        property: Identifier[79,84] name="write"
      arguments: TemplateLiteral[88,136]
        quasis[0]: TemplateElement[89,110] value={"raw":"\\n\\n Pattern matches ","cooked":"\n\n Pattern matches "}
        quasis[1]: TemplateElement[118,119] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[135,135] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[112,117] name="total"
        expressions[1]: Identifier[121,134] name="pluralizeTest"
  body[2]: ExpressionStatement[140,218]
    expression: CallExpression[140,217]
      callee: MemberExpression[140,159]
        object: MemberExpression[140,150]
          object: ThisExpression[140,144]
          property: Identifier[145,150] name="_pipe"
        property: Identifier[154,159] name="write"
      arguments: TemplateLiteral[165,213]
        quasis[0]: TemplateElement[166,187] value={"raw":"\\n\\n Pattern matches ","cooked":"\n\n Pattern matches "}
        quasis[1]: TemplateElement[195,196] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[212,212] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[189,194] name="total"
        expressions[1]: Identifier[198,211] name="pluralizeTest"
  body[3]: ExpressionStatement[220,303]
    expression: CallExpression[220,302]
      callee: MemberExpression[220,236]
        object: MemberExpression[220,230]
          object: ThisExpression[220,224]
          property: Identifier[225,230] name="_pipe"
        property: Identifier[231,236] name="write"
      arguments: TemplateLiteral[237,301]
        quasis[0]: TemplateElement[238,259] value={"raw":"\\n\\n Pattern matches ","cooked":"\n\n Pattern matches "}
        quasis[1]: TemplateElement[267,268] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[284,300] value={"raw":" but that's long","cooked":" but that's long"} tail
        expressions[0]: Identifier[261,266] name="total"
        expressions[1]: Identifier[270,283] name="pluralizeTest"
  body[4]: ExpressionStatement[305,392]
    expression: CallExpression[305,391]
      callee: MemberExpression[305,321]
        object: MemberExpression[305,315]
          object: ThisExpression[305,309]
          property: Identifier[310,315] name="_pipe"
        property: Identifier[316,321] name="write"
      arguments: TemplateLiteral[325,389]
        quasis[0]: TemplateElement[326,347] value={"raw":"\\n\\n Pattern matches ","cooked":"\n\n Pattern matches "}
        quasis[1]: TemplateElement[355,356] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[372,388] value={"raw":" but that's long","cooked":" but that's long"} tail
        expressions[0]: Identifier[349,354] name="total"
        expressions[1]: Identifier[358,371] name="pluralizeTest"
  body[5]: ExpressionStatement[394,481]
    expression: CallExpression[394,480]
      callee: MemberExpression[394,410]
        object: MemberExpression[394,404]
          object: ThisExpression[394,398]
          property: Identifier[399,404] name="_pipe"
        property: Identifier[405,410] name="write"
      arguments: TemplateLiteral[411,479]
        quasis[0]: TemplateElement[412,436] value={"raw":"\n  \\n\\n Pattern matches ","cooked":"\n  \n\n Pattern matches "}
        quasis[1]: TemplateElement[444,445] value={"raw":" ","cooked":" "}
        quasis[2]: TemplateElement[461,478] value={"raw":" but that's long\n","cooked":" but that's long\n"} tail
        expressions[0]: Identifier[438,443] name="total"
        expressions[1]: Identifier[447,460] name="pluralizeTest"
  body[6]: ExpressionStatement[484,498]
    expression: ArrowFunctionExpression[484,497] expression
      body: TemplateLiteral[490,497]
        quasis: TemplateElement[491,496] value={"raw":"\n  a\n","cooked":"\n  a\n"} tail
  body[7]: ExpressionStatement[500,520]
    expression: ArrowFunctionExpression[500,519] expression
      body: TemplateLiteral[508,519]
        quasis: TemplateElement[509,518] value={"raw":"\n    a\n  ","cooked":"\n    a\n  "} tail
  body[8]: ExpressionStatement[575,631]
    expression: AssignmentExpression[575,630] operator="+="
      left: Identifier[575,584] name="editTitle"
      right: TemplateLiteral[588,630]
        quasis[0]: TemplateElement[589,589] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[629,629] value={"raw":"","cooked":""} tail
        expressions: CallExpression[591,628]
          callee: Identifier[591,599] name="iconHTML"
          arguments: ObjectExpression[600,627]
            properties: Property[602,625] kind="init"
              key: Identifier[602,607] name="class"
              value: Literal[609,625] value="reply-to-glyph" raw="\"reply-to-glyph\""
```

## prints {"mode":"beautify"}: code

```
this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);
this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);
this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);
this._pipe.write(
  `\n\n Pattern matches ${total} ${pluralizeTest} but that's long`
);
this._pipe.write(
  `\n\n Pattern matches ${total} ${pluralizeTest} but that's long`
);
this._pipe.write(
  `\n  \n\n Pattern matches ${total} ${pluralizeTest} but that's long\n`
);
() => `\n  a\n`;
() => `\n    a\n  `;
editTitle += `${iconHTML({ class: "reply-to-glyph" })}`;
```

## prints {"mode":"minify"}: code

```
this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest} but that's long`);this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest} but that's long`);this._pipe.write(`\n  \n\n Pattern matches ${total} ${pluralizeTest} but that's long\n`);()=>`\n  a\n`;()=>`\n    a\n  `;editTitle+=`${iconHTML({class:"reply-to-glyph"})}`;
```

## prints {"mode":"copy"}: code

```
this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest}`);
this._pipe.write(
  `\n\n Pattern matches ${total} ${pluralizeTest}`
);
this._pipe
  .write(
    `\n\n Pattern matches ${total} ${pluralizeTest}`
  );

this._pipe.write(`\n\n Pattern matches ${total} ${pluralizeTest} but that's long`);

this._pipe.write(
  `\n\n Pattern matches ${total} ${pluralizeTest} but that's long`
);

this._pipe.write(`
  \n\n Pattern matches ${total} ${pluralizeTest} but that's long
`);


() => `
  a
`;

() =>
  `
    a
  `;


// https://github.com/prettier/prettier/issues/5529
editTitle += `${iconHTML({ class: "reply-to-glyph" })}`;

```
