## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] comment[16,24|18,24|16,18]// string[27,84|28,83]="A descriptor\\'s .kind must be \"method\" or \"field\"." ,[84,85] comment[89,119|91,119|89,91]// string[122,147|123,146]="0 backslash [  ' ] \"\"" ,[147,148] string[151,177|152,176]="0 backslash [  ' ] \"\"" ,[177,178] string[181,207|182,206]="1 backslash [ \\' ] \"\"" ,[207,208] string[211,238|212,237]="1 backslash [ \\' ] \"\"" ,[238,239] comment[243,262|245,262|243,245]// string[265,283|266,282]="\\'\"\" [     ]" ,[283,284] string[287,305|288,304]="\\'\"\" [ \\   ]" ,[305,306] string[309,327|310,326]="\\'\"\" [ \\  ]" ,[327,328] string[331,349|332,348]="\\'\"\" [ \\\\ ]" ,[349,350] string[353,372|354,371]="\\'\"\" [ \n    ]" ,[372,373] string[376,395|377,394]="\\'\"\" [ \\n   ]" ,[395,396] string[399,418|400,417]="\\'\"\" [ \\\n  ]" ,[418,419] string[422,441|423,440]="\\'\"\" [ \\\\n ]" ,[441,442] ][443,444] )[444,445] ;[445,446] end=447
```

## parses: tree

```
Program[0,447] sourceType="module"
  body: ExpressionStatement[0,446]
    expression: CallExpression[0,445]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: ArrayExpression[12,444]
        elements[0]: Literal[27,84] value="A descriptor\\'s .kind must be \"method\" or \"field\"." raw="\"A descriptor\\\\'s .kind must be \\\"method\\\" or \\\"field\\\".\""
        elements[1]: Literal[122,147] value="0 backslash [  ' ] \"\"" raw="\"0 backslash [  ' ] \\\"\\\"\""
        elements[2]: Literal[151,177] value="0 backslash [  ' ] \"\"" raw="\"0 backslash [  \\' ] \\\"\\\"\""
        elements[3]: Literal[181,207] value="1 backslash [ \\' ] \"\"" raw="\"1 backslash [ \\\\' ] \\\"\\\"\""
        elements[4]: Literal[211,238] value="1 backslash [ \\' ] \"\"" raw="\"1 backslash [ \\\\\\' ] \\\"\\\"\""
        elements[5]: Literal[265,283] value="\\'\"\" [     ]" raw="\"\\\\'\\\"\\\" [ \\    ]\""
        elements[6]: Literal[287,305] value="\\'\"\" [ \\   ]" raw="\"\\\\'\\\"\\\" [ \\\\   ]\""
        elements[7]: Literal[309,327] value="\\'\"\" [ \\  ]" raw="\"\\\\'\\\"\\\" [ \\\\\\  ]\""
        elements[8]: Literal[331,349] value="\\'\"\" [ \\\\ ]" raw="\"\\\\'\\\"\\\" [ \\\\\\\\ ]\""
        elements[9]: Literal[353,372] value="\\'\"\" [ \n    ]" raw="\"\\\\'\\\"\\\" [ \\n    ]\""
        elements[10]: Literal[376,395] value="\\'\"\" [ \\n   ]" raw="\"\\\\'\\\"\\\" [ \\\\n   ]\""
        elements[11]: Literal[399,418] value="\\'\"\" [ \\\n  ]" raw="\"\\\\'\\\"\\\" [ \\\\\\n  ]\""
        elements[12]: Literal[422,441] value="\\'\"\" [ \\\\n ]" raw="\"\\\\'\\\"\\\" [ \\\\\\\\n ]\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  [
    'A descriptor\\\'s .kind must be "method" or "field".',
    '0 backslash [  \' ] ""',
    '0 backslash [  \' ] ""',
    '1 backslash [ \\\' ] ""',
    '1 backslash [ \\\' ] ""',
    '\\\'"" [     ]',
    '\\\'"" [ \\   ]',
    '\\\'"" [ \\  ]',
    '\\\'"" [ \\\\ ]',
    '\\\'"" [ \n    ]',
    '\\\'"" [ \\n   ]',
    '\\\'"" [ \\\n  ]',
    '\\\'"" [ \\\\n ]'
  ]
);
```

## prints {"mode":"minify"}: code

```
console.log(['A descriptor\\\'s .kind must be "method" or "field".','0 backslash [  \' ] ""','0 backslash [  \' ] ""','1 backslash [ \\\' ] ""','1 backslash [ \\\' ] ""','\\\'"" [     ]','\\\'"" [ \\   ]','\\\'"" [ \\  ]','\\\'"" [ \\\\ ]','\\\'"" [ \n    ]','\\\'"" [ \\n   ]','\\\'"" [ \\\n  ]','\\\'"" [ \\\\n ]']);
```

## prints {"mode":"copy"}: code

```
console.log([
  // 18351
  "A descriptor\\'s .kind must be \"method\" or \"field\".",

  // Will switch to single quote
  "0 backslash [  ' ] \"\"",
  "0 backslash [  \' ] \"\"",
  "1 backslash [ \\' ] \"\"",
  "1 backslash [ \\\' ] \"\"",

  // Other charectors
  "\\'\"\" [ \    ]",
  "\\'\"\" [ \\   ]",
  "\\'\"\" [ \\\  ]",
  "\\'\"\" [ \\\\ ]",
  "\\'\"\" [ \n    ]",
  "\\'\"\" [ \\n   ]",
  "\\'\"\" [ \\\n  ]",
  "\\'\"\" [ \\\\n ]",
]);

```
