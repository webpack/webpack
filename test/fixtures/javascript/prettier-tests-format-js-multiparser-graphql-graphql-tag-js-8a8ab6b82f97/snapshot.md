## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,29|17,28]="graphql-tag" ;[29,30] const[32,37] name[38,43] =[44,45] name[46,49] `[49,50] template[50,128] `[128,129] ;[129,130] comment[133,156|135,156|133,135]// name[158,161] `[161,162] template[162,231] ${[231,233] name[233,254] }[254,255] template[255,255] ${[255,257] name[257,273] }[273,274] template[274,275] `[275,276] comment[279,317|281,317|279,281]// name[319,322] `[322,323] template[323,347] ${[347,349] name[349,351] }[351,352] template[352,364] `[364,365] comment[368,418|370,418|368,370]// name[420,423] `[423,424] template[424,462] ${[462,464] name[464,468] }[468,469] template[469,470] `[470,471] comment[474,498|476,498|474,476]// name[500,503] `[503,504] template[504,550] `[550,551] comment[552,598|554,598|552,554]// comment[601,678|603,678|601,603]// comment[679,697|681,697|679,681]// name[699,702] `[702,703] template[703,714] ${[714,716] name[716,719] }[719,720] template[720,720] ${[720,722] name[722,725] }[725,726] template[726,728] ${[728,730] name[730,735] }[735,736] template[736,737] ${[737,739] name[739,743] }[743,744] template[744,746] ${[746,748] name[748,752] }[752,753] template[753,764] ${[764,766] name[766,769] }[769,770] template[770,782] ${[782,784] name[784,789] }[789,790] template[790,802] ${[802,804] name[804,809] }[809,810] template[810,891] `[891,892] comment[895,944|897,944|895,897]// name[946,949] `[949,950] template[950,950] ${[950,952] name[952,955] }[955,956] template[956,976] ${[976,978] name[978,981] }[981,982] template[982,982] `[982,983] comment[986,1008|988,1008|986,988]// name[1010,1013] `[1013,1014] template[1014,1014] ${[1014,1016] name[1016,1020] }[1020,1021] template[1021,1021] `[1021,1022] comment[1025,1041|1027,1041|1025,1027]// name[1043,1046] `[1046,1047] template[1047,1056] `[1056,1057] comment[1058,1104|1060,1104|1058,1060]// comment[1107,1126|1109,1126|1107,1109]// name[1128,1131] `[1131,1132] template[1132,1135] `[1135,1136] comment[1139,1148|1141,1148|1139,1141]// name[1150,1153] `[1153,1154] template[1154,1154] `[1154,1155] comment[1158,1189|1160,1189|1158,1160]// comment[1190,1261|1192,1261|1190,1192]// comment[1262,1323|1264,1323|1262,1264]// name[1325,1328] `[1328,1329] template[1329,1332] ${[1332,1334] name[1334,1338] }[1338,1339] template[1339,1411] ${[1411,1413] name[1413,1417] }[1417,1418] template[1418,1431] ${[1431,1433] name[1433,1437] }[1437,1438] template[1438,1452] ${[1452,1454] name[1454,1458] }[1458,1459] template[1459,1485] ${[1485,1487] name[1487,1491] }[1491,1492] template[1492,1503] `[1503,1504] comment[1507,1528|1509,1528|1507,1509]// name[1530,1533] `[1533,1534] template[1534,1568] ${[1568,1570] name[1570,1591] }[1591,1592] template[1592,1696] ${[1696,1698] name[1698,1714] }[1714,1715] template[1715,1718] ${[1718,1720] name[1720,1736] ([1736,1737] {[1737,1738] name[1744,1751] :[1751,1752] string[1754,1767|1755,1766]="a good idea" }[1772,1773] )[1773,1774] }[1774,1775] template[1775,1777] ${[1777,1779] name[1779,1787] }[1787,1788] template[1788,1831] ${[1831,1833] name[1834,1842] }[1843,1844] template[1844,1844] `[1844,1845] end=1846
```

## parses: tree

```
Program[0,1846] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="gql"
    source: Literal[16,29] value="graphql-tag" raw="\"graphql-tag\""
  body[1]: VariableDeclaration[32,130] kind="const"
    declarations: VariableDeclarator[38,129]
      id: Identifier[38,43] name="query"
      init: TaggedTemplateExpression[46,129]
        tag: Identifier[46,49] name="gql"
        quasi: TemplateLiteral[49,129]
          quasis: TemplateElement[50,128] value={"raw":"\n      {\n    user(   id :   5  )  {\n      firstName\n\n      lastName\n    }\n  }\n","cooked":"\n      {\n    user(   id :   5  )  {\n      firstName\n\n      lastName\n    }\n  }\n"} tail
  body[2]: ExpressionStatement[158,276]
    expression: TaggedTemplateExpression[158,276]
      tag: Identifier[158,161] name="gql"
      quasi: TemplateLiteral[161,276]
        quasis[0]: TemplateElement[162,231] value={"raw":"\nquery User {\n  user(id:5){\n    ...UserDetails\n    ...Friends\n  }\n}\n\n","cooked":"\nquery User {\n  user(id:5){\n    ...UserDetails\n    ...Friends\n  }\n}\n\n"}
        quasis[1]: TemplateElement[255,255] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[274,275] value={"raw":"\n","cooked":"\n"} tail
        expressions[0]: Identifier[233,254] name="USER_DETAILS_FRAGMENT"
        expressions[1]: Identifier[257,273] name="FRIENDS_FRAGMENT"
  body[3]: ExpressionStatement[319,365]
    expression: TaggedTemplateExpression[319,365]
      tag: Identifier[319,322] name="gql"
      quasi: TemplateLiteral[322,365]
        quasis[0]: TemplateElement[323,347] value={"raw":"\nquery User {\n  user(id:","cooked":"\nquery User {\n  user(id:"}
        quasis[1]: TemplateElement[352,364] value={"raw":"){ name }\n}\n","cooked":"){ name }\n}\n"} tail
        expressions: Identifier[349,351] name="id"
  body[4]: ExpressionStatement[420,471]
    expression: TaggedTemplateExpression[420,471]
      tag: Identifier[420,423] name="gql"
      quasi: TemplateLiteral[423,471]
        quasis[0]: TemplateElement[424,462] value={"raw":"\nquery User {\n  user(id:5){ name }\n}\n#","cooked":"\nquery User {\n  user(id:5){ name }\n}\n#"}
        quasis[1]: TemplateElement[469,470] value={"raw":"\n","cooked":"\n"} tail
        expressions: Identifier[464,468] name="test"
  body[5]: ExpressionStatement[500,551]
    expression: TaggedTemplateExpression[500,551]
      tag: Identifier[500,503] name="gql"
      quasi: TemplateLiteral[503,551]
        quasis: TemplateElement[504,550] value={"raw":"\nquery User {\n  user(id:5){ name }\n}\n# comment","cooked":"\nquery User {\n  user(id:5){ name }\n}\n# comment"} tail
  body[6]: ExpressionStatement[699,892]
    expression: TaggedTemplateExpression[699,892]
      tag: Identifier[699,702] name="gql"
      quasi: TemplateLiteral[702,892]
        quasis[0]: TemplateElement[703,714] value={"raw":"\n# comment\n","cooked":"\n# comment\n"}
        quasis[1]: TemplateElement[720,720] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[726,728] value={"raw":"  ","cooked":"  "}
        quasis[3]: TemplateElement[736,737] value={"raw":"\n","cooked":"\n"}
        quasis[4]: TemplateElement[744,746] value={"raw":"\n\n","cooked":"\n\n"}
        quasis[5]: TemplateElement[753,764] value={"raw":"\n# comment\n","cooked":"\n# comment\n"}
        quasis[6]: TemplateElement[770,782] value={"raw":"\n\n# comment\n","cooked":"\n\n# comment\n"}
        quasis[7]: TemplateElement[790,802] value={"raw":"\n# comment\n\n","cooked":"\n# comment\n\n"}
        quasis[8]: TemplateElement[810,891] value={"raw":"\n\n  # comment with trailing whitespace      \n\n\n# blank line above this comment\n\n\n","cooked":"\n\n  # comment with trailing whitespace      \n\n\n# blank line above this comment\n\n\n"} tail
        expressions[0]: Identifier[716,719] name="one"
        expressions[1]: Identifier[722,725] name="two"
        expressions[2]: Identifier[730,735] name="three"
        expressions[3]: Identifier[739,743] name="four"
        expressions[4]: Identifier[748,752] name="five"
        expressions[5]: Identifier[766,769] name="six"
        expressions[6]: Identifier[784,789] name="seven"
        expressions[7]: Identifier[804,809] name="eight"
  body[7]: ExpressionStatement[946,983]
    expression: TaggedTemplateExpression[946,983]
      tag: Identifier[946,949] name="gql"
      quasi: TemplateLiteral[949,983]
        quasis[0]: TemplateElement[950,950] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[956,976] value={"raw":" query Test { test }","cooked":" query Test { test }"}
        quasis[2]: TemplateElement[982,982] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[952,955] name="one"
        expressions[1]: Identifier[978,981] name="two"
  body[8]: ExpressionStatement[1010,1022]
    expression: TaggedTemplateExpression[1010,1022]
      tag: Identifier[1010,1013] name="gql"
      quasi: TemplateLiteral[1013,1022]
        quasis[0]: TemplateElement[1014,1014] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[1021,1021] value={"raw":"","cooked":""} tail
        expressions: Identifier[1016,1020] name="test"
  body[9]: ExpressionStatement[1043,1057]
    expression: TaggedTemplateExpression[1043,1057]
      tag: Identifier[1043,1046] name="gql"
      quasi: TemplateLiteral[1046,1057]
        quasis: TemplateElement[1047,1056] value={"raw":"# comment","cooked":"# comment"} tail
  body[10]: ExpressionStatement[1128,1136]
    expression: TaggedTemplateExpression[1128,1136]
      tag: Identifier[1128,1131] name="gql"
      quasi: TemplateLiteral[1131,1136]
        quasis: TemplateElement[1132,1135] value={"raw":"   ","cooked":"   "} tail
  body[11]: ExpressionStatement[1150,1155]
    expression: TaggedTemplateExpression[1150,1155]
      tag: Identifier[1150,1153] name="gql"
      quasi: TemplateLiteral[1153,1155]
        quasis: TemplateElement[1154,1154] value={"raw":"","cooked":""} tail
  body[12]: ExpressionStatement[1325,1504]
    expression: TaggedTemplateExpression[1325,1504]
      tag: Identifier[1325,1328] name="gql"
      quasi: TemplateLiteral[1328,1504]
        quasis[0]: TemplateElement[1329,1332] value={"raw":"\n  ","cooked":"\n  "}
        quasis[1]: TemplateElement[1339,1411] value={"raw":" # comment\n\n  query Test { # comment\n    test # comment\n  } # comment\n  ","cooked":" # comment\n\n  query Test { # comment\n    test # comment\n  } # comment\n  "}
        quasis[2]: TemplateElement[1418,1431] value={"raw":" # comment\n  ","cooked":" # comment\n  "}
        quasis[3]: TemplateElement[1438,1452] value={"raw":" # comment\n\n  ","cooked":" # comment\n\n  "}
        quasis[4]: TemplateElement[1459,1485] value={"raw":" # comment\n\n  # comment\n  ","cooked":" # comment\n\n  # comment\n  "}
        quasis[5]: TemplateElement[1492,1503] value={"raw":" # comment\n","cooked":" # comment\n"} tail
        expressions[0]: Identifier[1334,1338] name="test"
        expressions[1]: Identifier[1413,1417] name="test"
        expressions[2]: Identifier[1433,1437] name="test"
        expressions[3]: Identifier[1454,1458] name="test"
        expressions[4]: Identifier[1487,1491] name="test"
  body[13]: ExpressionStatement[1530,1845]
    expression: TaggedTemplateExpression[1530,1845]
      tag: Identifier[1530,1533] name="gql"
      quasi: TemplateLiteral[1533,1845]
        quasis[0]: TemplateElement[1534,1568] value={"raw":"\n\n\n\nquery User {\n  test\n}\n\n    \n\t\n","cooked":"\n\n\n\nquery User {\n  test\n}\n\n    \n\t\n"}
        quasis[1]: TemplateElement[1592,1696] value={"raw":"\n\n   # Comment    \n   # that continues on a new line\n\n    \n   # and has a blank line in the middle\n\n    ","cooked":"\n\n   # Comment    \n   # that continues on a new line\n\n    \n   # and has a blank line in the middle\n\n    "}
        quasis[2]: TemplateElement[1715,1718] value={"raw":"\n  ","cooked":"\n  "}
        quasis[3]: TemplateElement[1775,1777] value={"raw":"\n\n","cooked":"\n\n"}
        quasis[4]: TemplateElement[1788,1831] value={"raw":"#comment\n\nfragment another on User { name\n}","cooked":"#comment\n\nfragment another on User { name\n}"}
        quasis[5]: TemplateElement[1844,1844] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[1570,1591] name="USER_DETAILS_FRAGMENT"
        expressions[1]: Identifier[1698,1714] name="FRIENDS_FRAGMENT"
        expressions[2]: CallExpression[1720,1774]
          callee: Identifier[1720,1736] name="generateFragment"
          arguments: ObjectExpression[1737,1773]
            properties: Property[1744,1767] kind="init"
              key: Identifier[1744,1751] name="totally"
              value: Literal[1754,1767] value="a good idea" raw="\"a good idea\""
        expressions[3]: Identifier[1779,1787] name="fragment"
        expressions[4]: Identifier[1834,1842] name="fragment"
```

## prints {"mode":"beautify"}: code

```
import gql from "graphql-tag";

const query = gql`
      {
    user(   id :   5  )  {
      firstName

      lastName
    }
  }
`;
gql`
query User {
  user(id:5){
    ...UserDetails
    ...Friends
  }
}

${USER_DETAILS_FRAGMENT}${FRIENDS_FRAGMENT}
`;
gql`
query User {
  user(id:${id}){ name }
}
`;
gql`
query User {
  user(id:5){ name }
}
#${test}
`;
gql`
query User {
  user(id:5){ name }
}
# comment`;
gql`
# comment
${one}${two}  ${three}
${four}

${five}
# comment
${six}

# comment
${seven}
# comment

${eight}

  # comment with trailing whitespace      


# blank line above this comment


`;
gql`${one} query Test { test }${two}`;
gql`${test}`;
gql`# comment`;
gql`   `;
gql``;
gql`
  ${test} # comment

  query Test { # comment
    test # comment
  } # comment
  ${test} # comment
  ${test} # comment

  ${test} # comment

  # comment
  ${test} # comment
`;
gql`



query User {
  test
}

    
	
${USER_DETAILS_FRAGMENT}

   # Comment    
   # that continues on a new line

    
   # and has a blank line in the middle

    ${FRIENDS_FRAGMENT}
  ${generateFragment({
  totally: "a good idea"
})}

${fragment}#comment

fragment another on User { name
}${fragment}`;
```

## prints {"mode":"minify"}: code

```
import gql from"graphql-tag";const query=gql`
      {
    user(   id :   5  )  {
      firstName

      lastName
    }
  }
`;gql`
query User {
  user(id:5){
    ...UserDetails
    ...Friends
  }
}

${USER_DETAILS_FRAGMENT}${FRIENDS_FRAGMENT}
`;gql`
query User {
  user(id:${id}){ name }
}
`;gql`
query User {
  user(id:5){ name }
}
#${test}
`;gql`
query User {
  user(id:5){ name }
}
# comment`;gql`
# comment
${one}${two}  ${three}
${four}

${five}
# comment
${six}

# comment
${seven}
# comment

${eight}

  # comment with trailing whitespace      


# blank line above this comment


`;gql`${one} query Test { test }${two}`;gql`${test}`;gql`# comment`;gql`   `;gql``;gql`
  ${test} # comment

  query Test { # comment
    test # comment
  } # comment
  ${test} # comment
  ${test} # comment

  ${test} # comment

  # comment
  ${test} # comment
`;gql`



query User {
  test
}

    
	
${USER_DETAILS_FRAGMENT}

   # Comment    
   # that continues on a new line

    
   # and has a blank line in the middle

    ${FRIENDS_FRAGMENT}
  ${generateFragment({totally:"a good idea"})}

${fragment}#comment

fragment another on User { name
}${fragment}`;
```

## prints {"mode":"copy"}: code

```
import gql from "graphql-tag";

const query = gql`
      {
    user(   id :   5  )  {
      firstName

      lastName
    }
  }
`;


// With interpolations:

gql`
query User {
  user(id:5){
    ...UserDetails
    ...Friends
  }
}

${USER_DETAILS_FRAGMENT}${FRIENDS_FRAGMENT}
`


// Skip if non-toplevel interpolation:

gql`
query User {
  user(id:${id}){ name }
}
`


// Skip if top-level interpolation within comment:

gql`
query User {
  user(id:5){ name }
}
#${test}
`


// Comment on last line:

gql`
query User {
  user(id:5){ name }
}
# comment`
// ` <-- editor syntax highlighting workaround


// Preserve up to one blank line between things and enforce linebreak between
// interpolations:

gql`
# comment
${one}${two}  ${three}
${four}

${five}
# comment
${six}

# comment
${seven}
# comment

${eight}

  # comment with trailing whitespace      


# blank line above this comment


`


// Interpolation directly before and after query:

gql`${one} query Test { test }${two}`


// Only interpolation:

gql`${test}`


// Only comment:

gql`# comment`
// ` <-- editor syntax highlighting workaround


// Only whitespace:

gql`   `


// Empty:

gql``


// Comments after other things:
// Currently, comments after interpolations are moved to the next line.
// We might want to keep them on the next line in the future.

gql`
  ${test} # comment

  query Test { # comment
    test # comment
  } # comment
  ${test} # comment
  ${test} # comment

  ${test} # comment

  # comment
  ${test} # comment
`


// Larger mixed test:

gql`



query User {
  test
}

    
	
${USER_DETAILS_FRAGMENT}

   # Comment    
   # that continues on a new line

    
   # and has a blank line in the middle

    ${FRIENDS_FRAGMENT}
  ${generateFragment({
     totally:  "a good idea"
    })}

${fragment}#comment

fragment another on User { name
}${ fragment }`

```
