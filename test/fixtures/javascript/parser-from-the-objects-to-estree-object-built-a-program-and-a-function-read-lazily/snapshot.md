## tokenizes: tokens

```
length 39126, sha256 6ae87ce26a0ed684
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" name[18,24] {[25,26] name[27,31] :[31,32] string[33,39|34,38]="json" }[40,41] ;[41,42] export[43,49] function[50,58] name[59,60] ([60,61] name[
…
158,4159] ][4159,4160] ][4160,4161] ][4161,4162] ][4162,4163] ][4163,4164] ][4164,4165] ][4165,4166] ][4166,4167] ][4167,4168] ][4168,4169] ][4169,4170] ][4170,4171] ][4171,4172] ;[4172,4173] end=4174
```

## parses: tree

```
length 218911, sha256 96e90dfb4ecb19e2
Program[0,4174] sourceType="module"
  body[0]: ImportDeclaration[0,42]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="\"b\"
…
                                                                                                                                                                    elements: ArrayExpression[3871,3873]
```

## prints {"mode":"beautify"}: code

```
length 186169, sha256 e6b816ea8563b434
import a from "b"assert{ type: "json" };
export function f(p) {
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p++;
  p
…
                  ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ];
```

## prints {"mode":"minify"}: code

```
length 3460, sha256 8383e210275a7e72
import a from"b"assert{type:"json"};export function f(p){p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++;p++
…
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]];
```

## prints {"mode":"copy"}: code

```
length 4174, sha256 62a482011c69b68e
import a from "b" assert { type: "json" };
export function f(p) {
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
p++;
…
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]];

```
