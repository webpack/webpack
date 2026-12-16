## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[17,35|19,35|17,19]// var[38,41] name[42,50] =[51,52] string[57,60|58,59]="\"" +/-[61,62] this[63,67] .[67,68] name[68,71] +/-[72,73] string[74,77|75,76]=" " +/-[78,79] this[80,84] .[84,85] name[85,91] +/-[92,93] string[94,100|95,99]="\";\n" +/-[101,102] this[107,111] .[111,112] name[112,124] ([124,125] )[125,126] +/-[127,128] string[133,142|134,141]="var fn=" +/-[143,144] this[145,149] .[149,150] name[150,166] ([166,167] string[167,171|168,170]="fn" ,[171,172] string[173,182|174,181]="s,l,a,i" )[182,183] +/-[184,185] name[190,195] +/-[196,197] this[202,206] .[206,207] name[207,215] ([215,216] )[216,217] +/-[218,219] string[224,236|225,235]="return fn;" ;[236,237] comment[241,259|243,259|241,243]// const[262,267] name[268,276] =[277,278] name[279,285] .[285,286] name[286,292] ([292,293] num[298,299] ,[299,300] num[301,302] ,[302,303] num[304,305] ,[305,306] num[311,312] ,[312,313] num[314,315] ,[315,316] num[317,318] ,[318,319] num[324,325] ,[325,326] num[327,328] ,[328,329] num[330,331] )[334,335] ;[335,336] comment[340,394|342,394|340,342]// comment[398,416|400,416|398,400]// const[419,424] name[425,451] =[452,453] {[456,457] string[462,468|463,467]="ewww" :[468,469] string[482,500|483,499]="gross-formatting" ,[500,501] }[504,505] ;[505,506] function[510,518] name[519,529] ([529,530] )[530,531] {[532,533] name[538,539] ([539,540] name[542,543] )[545,546] ;[546,547] comment[548,566|550,566|548,550]// comment[571,612|573,612|571,573]// }[615,616] comment[620,638|622,638|620,622]// name[641,648] .[648,649] name[649,654] ([654,655] string[660,678|661,677]="In order to use " +/-[679,680] name[681,687] +/-[688,689] string[690,718|691,717]=", you need to configure a " +/-[719,720] string[725,781|726,780]="few environment variables to be able to commit to the " +/-[782,783] string[788,840|789,839]="repository. Follow those steps to get you setup:\n" +/-[841,842] string[847,851|848,850]="\n" +/-[852,853] string[858,906|859,905]="Go to https://github.com/settings/tokens/new\n" +/-[907,908] string[913,949|914,948]=" - Fill \"Token description\" with \"" +/-[950,951] name[952,958] +/-[959,960] string[961,968|962,967]=" for " +/-[969,970] name[977,985] +/-[986,987] string[988,993|989,992]="\"\n" +/-[994,995] string[1000,1026|1001,1025]=" - Check \"public_repo\"\n" +/-[1027,1028] string[1033,1062|1034,1061]=" - Press \"Generate Token\"\n" +/-[1063,1064] string[1069,1073|1070,1072]="\n" +/-[1074,1075] string[1080,1130|1081,1129]="In a different tab, go to https://travis-ci.org/" +/-[1131,1132] name[1139,1147] +/-[1148,1149] string[1150,1163|1151,1162]="/settings\n" +/-[1164,1165] string[1170,1231|1171,1230]=" - Make sure \"Build only if .travis.yml is present\" is ON\n" +/-[1232,1233] string[1238,1307|1239,1306]=" - Fill \"Name\" with \"GITHUB_USER\" and \"Value\" with the name of the " +/-[1308,1309] string[1316,1369|1317,1368]="account you generated the token with. Press \"Add\"\n" +/-[1370,1371] string[1376,1380|1377,1379]="\n" +/-[1381,1382] string[1387,1453|1388,1452]="Once this is done, commit anything to the repository to restart " +/-[1454,1455] string[1462,1492|1463,1491]="Travis and it should work :)" )[1495,1496] ;[1496,1497] }[1498,1499] const[1501,1506] name[1507,1515] =[1516,1517] {[1518,1519] comment[1522,1540|1524,1540|1522,1524]// string[1543,1550|1544,1549]="_text" :[1550,1551] string[1552,1572|1553,1571]="Turn on the lights" ,[1572,1573] name[1576,1582] :[1582,1583] string[1584,1592|1585,1591]="lights" ,[1592,1593] }[1594,1595] ;[1595,1596] end=1597
```

## parses: tree

```
Program[0,1597] sourceType="module"
  body[0]: FunctionDeclaration[0,1499]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,1499]
      body[0]: VariableDeclaration[38,237] kind="var"
        declarations: VariableDeclarator[42,236]
          id: Identifier[42,50] name="fnString"
          init: BinaryExpression[57,236] operator="+"
            left: BinaryExpression[57,217] operator="+"
              left: BinaryExpression[57,195] operator="+"
                left: BinaryExpression[57,183] operator="+"
                  left: BinaryExpression[57,142] operator="+"
                    left: BinaryExpression[57,126] operator="+"
                      left: BinaryExpression[57,100] operator="+"
                        left: BinaryExpression[57,91] operator="+"
                          left: BinaryExpression[57,77] operator="+"
                            left: BinaryExpression[57,71] operator="+"
                              left: Literal[57,60] value="\"" raw="'\"'"
                              right: MemberExpression[63,71]
                                object: ThisExpression[63,67]
                                property: Identifier[68,71] name="USE"
                            right: Literal[74,77] value=" " raw="' '"
                          right: MemberExpression[80,91]
                            object: ThisExpression[80,84]
                            property: Identifier[85,91] name="STRICT"
                        right: Literal[94,100] value="\";\n" raw="'\";\\n'"
                      right: CallExpression[107,126]
                        callee: MemberExpression[107,124]
                          object: ThisExpression[107,111]
                          property: Identifier[112,124] name="filterPrefix"
                    right: Literal[133,142] value="var fn=" raw="'var fn='"
                  right: CallExpression[145,183]
                    callee: MemberExpression[145,166]
                      object: ThisExpression[145,149]
                      property: Identifier[150,166] name="generateFunction"
                    arguments[0]: Literal[167,171] value="fn" raw="'fn'"
                    arguments[1]: Literal[173,182] value="s,l,a,i" raw="'s,l,a,i'"
                right: Identifier[190,195] name="extra"
              right: CallExpression[202,217]
                callee: MemberExpression[202,215]
                  object: ThisExpression[202,206]
                  property: Identifier[207,215] name="watchFns"
            right: Literal[224,236] value="return fn;" raw="'return fn;'"
      body[1]: VariableDeclaration[262,336] kind="const"
        declarations: VariableDeclarator[268,335]
          id: Identifier[268,276] name="identity"
          init: CallExpression[279,335]
            callee: MemberExpression[279,292]
              object: Identifier[279,285] name="Matrix"
              property: Identifier[286,292] name="create"
            arguments[0]: Literal[298,299] value=1 raw="1"
            arguments[1]: Literal[301,302] value=0 raw="0"
            arguments[2]: Literal[304,305] value=0 raw="0"
            arguments[3]: Literal[311,312] value=0 raw="0"
            arguments[4]: Literal[314,315] value=1 raw="1"
            arguments[5]: Literal[317,318] value=0 raw="0"
            arguments[6]: Literal[324,325] value=0 raw="0"
            arguments[7]: Literal[327,328] value=0 raw="0"
            arguments[8]: Literal[330,331] value=0 raw="0"
      body[2]: VariableDeclaration[419,506] kind="const"
        declarations: VariableDeclarator[425,505]
          id: Identifier[425,451] name="commentsWithPrettierIgnore"
          init: ObjectExpression[456,505]
            properties: Property[462,500] kind="init"
              key: Literal[462,468] value="ewww" raw="\"ewww\""
              value: Literal[482,500] value="gross-formatting" raw="\"gross-formatting\""
      body[3]: FunctionDeclaration[510,616]
        id: Identifier[519,529] name="giveMeSome"
        body: BlockStatement[532,616]
          body: ExpressionStatement[538,547]
            expression: CallExpression[538,546]
              callee: Identifier[538,539] name="a"
              arguments: Identifier[542,543] name="a"
      body[4]: ExpressionStatement[641,1497]
        expression: CallExpression[641,1496]
          callee: MemberExpression[641,654]
            object: Identifier[641,648] name="console"
            property: Identifier[649,654] name="error"
          arguments: BinaryExpression[660,1492] operator="+"
            left: BinaryExpression[660,1453] operator="+"
              left: BinaryExpression[660,1380] operator="+"
                left: BinaryExpression[660,1369] operator="+"
                  left: BinaryExpression[660,1307] operator="+"
                    left: BinaryExpression[660,1231] operator="+"
                      left: BinaryExpression[660,1163] operator="+"
                        left: BinaryExpression[660,1147] operator="+"
                          left: BinaryExpression[660,1130] operator="+"
                            left: BinaryExpression[660,1073] operator="+"
                              left: BinaryExpression[660,1062] operator="+"
                                left: BinaryExpression[660,1026] operator="+"
                                  left: BinaryExpression[660,993] operator="+"
                                    left: BinaryExpression[660,985] operator="+"
                                      left: BinaryExpression[660,968] operator="+"
                                        left: BinaryExpression[660,958] operator="+"
                                          left: BinaryExpression[660,949] operator="+"
                                            left: BinaryExpression[660,906] operator="+"
                                              left: BinaryExpression[660,851] operator="+"
                                                left: BinaryExpression[660,840] operator="+"
                                                  left: BinaryExpression[660,781] operator="+"
                                                    left: BinaryExpression[660,718] operator="+"
                                                      left: BinaryExpression[660,687] operator="+"
                                                        left: Literal[660,678] value="In order to use " raw="'In order to use '"
                                                        right: Identifier[681,687] name="prompt"
                                                      right: Literal[690,718] value=", you need to configure a " raw="', you need to configure a '"
                                                    right: Literal[725,781] value="few environment variables to be able to commit to the " raw="'few environment variables to be able to commit to the '"
                                                  right: Literal[788,840] value="repository. Follow those steps to get you setup:\n" raw="'repository. Follow those steps to get you setup:\\n'"
                                                right: Literal[847,851] value="\n" raw="'\\n'"
                                              right: Literal[858,906] value="Go to https://github.com/settings/tokens/new\n" raw="'Go to https://github.com/settings/tokens/new\\n'"
                                            right: Literal[913,949] value=" - Fill \"Token description\" with \"" raw="' - Fill \"Token description\" with \"'"
                                          right: Identifier[952,958] name="prompt"
                                        right: Literal[961,968] value=" for " raw="' for '"
                                      right: Identifier[977,985] name="repoSlug"
                                    right: Literal[988,993] value="\"\n" raw="'\"\\n'"
                                  right: Literal[1000,1026] value=" - Check \"public_repo\"\n" raw="' - Check \"public_repo\"\\n'"
                                right: Literal[1033,1062] value=" - Press \"Generate Token\"\n" raw="' - Press \"Generate Token\"\\n'"
                              right: Literal[1069,1073] value="\n" raw="'\\n'"
                            right: Literal[1080,1130] value="In a different tab, go to https://travis-ci.org/" raw="'In a different tab, go to https://travis-ci.org/'"
                          right: Identifier[1139,1147] name="repoSlug"
                        right: Literal[1150,1163] value="/settings\n" raw="'/settings\\n'"
                      right: Literal[1170,1231] value=" - Make sure \"Build only if .travis.yml is present\" is ON\n" raw="' - Make sure \"Build only if .travis.yml is present\" is ON\\n'"
                    right: Literal[1238,1307] value=" - Fill \"Name\" with \"GITHUB_USER\" and \"Value\" with the name of the " raw="' - Fill \"Name\" with \"GITHUB_USER\" and \"Value\" with the name of the '"
                  right: Literal[1316,1369] value="account you generated the token with. Press \"Add\"\n" raw="'account you generated the token with. Press \"Add\"\\n'"
                right: Literal[1376,1380] value="\n" raw="'\\n'"
              right: Literal[1387,1453] value="Once this is done, commit anything to the repository to restart " raw="'Once this is done, commit anything to the repository to restart '"
            right: Literal[1462,1492] value="Travis and it should work :)" raw="'Travis and it should work :)'"
  body[1]: VariableDeclaration[1501,1596] kind="const"
    declarations: VariableDeclarator[1507,1595]
      id: Identifier[1507,1515] name="response"
      init: ObjectExpression[1518,1595]
        properties[0]: Property[1543,1572] kind="init"
          key: Literal[1543,1550] value="_text" raw="'_text'"
          value: Literal[1552,1572] value="Turn on the lights" raw="'Turn on the lights'"
        properties[1]: Property[1576,1592] kind="init"
          key: Identifier[1576,1582] name="intent"
          value: Literal[1584,1592] value="lights" raw="'lights'"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var fnString =
    '"' + this.USE + " " + this.STRICT + '";\n' + this.filterPrefix() +
    "var fn=" +
    this.generateFunction("fn", "s,l,a,i") +
    extra +
    this.watchFns() +
    "return fn;";
  const identity = Matrix.create(1, 0, 0, 0, 1, 0, 0, 0, 0);
  const commentsWithPrettierIgnore = {
    ewww: "gross-formatting",
  };

  function giveMeSome() {
    a(a);
  }
  console.error(
    "In order to use " + prompt + ", you need to configure a " +
      "few environment variables to be able to commit to the " +
      "repository. Follow those steps to get you setup:\n" +
      "\n" +
      "Go to https://github.com/settings/tokens/new\n" +
      ' - Fill "Token description" with "' +
      prompt +
      " for " +
      repoSlug +
      '"\n' +
      ' - Check "public_repo"\n' +
      ' - Press "Generate Token"\n' +
      "\n" +
      "In a different tab, go to https://travis-ci.org/" +
      repoSlug +
      "/settings\n" +
      ' - Make sure "Build only if .travis.yml is present" is ON\n' +
      ' - Fill "Name" with "GITHUB_USER" and "Value" with the name of the ' +
      'account you generated the token with. Press "Add"\n' +
      "\n" +
      "Once this is done, commit anything to the repository to restart " +
      "Travis and it should work :)"
  );
}

const response = {
  _text: "Turn on the lights",
  intent: "lights",
};
```

## prints {"mode":"minify"}: code

```
function a(){var fnString='"'+this.USE+" "+this.STRICT+'";\n'+this.filterPrefix()+"var fn="+this.generateFunction("fn","s,l,a,i")+extra+this.watchFns()+"return fn;";const identity=Matrix.create(1,0,0,0,1,0,0,0,0);const commentsWithPrettierIgnore={ewww:"gross-formatting"};function giveMeSome(){a(a)}console.error("In order to use "+prompt+", you need to configure a "+"few environment variables to be able to commit to the "+"repository. Follow those steps to get you setup:\n"+"\n"+"Go to https://github.com/settings/tokens/new\n"+' - Fill "Token description" with "'+prompt+" for "+repoSlug+'"\n'+' - Check "public_repo"\n'+' - Press "Generate Token"\n'+"\n"+"In a different tab, go to https://travis-ci.org/"+repoSlug+"/settings\n"+' - Make sure "Build only if .travis.yml is present" is ON\n'+' - Fill "Name" with "GITHUB_USER" and "Value" with the name of the '+'account you generated the token with. Press "Add"\n'+"\n"+"Once this is done, commit anything to the repository to restart "+"Travis and it should work :)")}const response={_text:"Turn on the lights",intent:"lights"};
```

## prints {"mode":"copy"}: code

```
function a() {
  // prettier-ignore
  var fnString =
    '"' + this.USE + ' ' + this.STRICT + '";\n' +
    this.filterPrefix() +
    'var fn=' + this.generateFunction('fn', 's,l,a,i') +
    extra +
    this.watchFns() +
    'return fn;';

  // prettier-ignore
  const identity = Matrix.create(
    1, 0, 0,
    0, 1, 0,
    0, 0, 0
  );

  // Let's make sure that this comment doesn't interfere

  // prettier-ignore
  const commentsWithPrettierIgnore =   {
    "ewww":
            "gross-formatting",
  };

  function giveMeSome() {
    a(  a  ); // prettier-ignore
    // shouldn't I return something?  :shrug:
  }

  // prettier-ignore
  console.error(
    'In order to use ' + prompt + ', you need to configure a ' +
    'few environment variables to be able to commit to the ' +
    'repository. Follow those steps to get you setup:\n' +
    '\n' +
    'Go to https://github.com/settings/tokens/new\n' +
    ' - Fill "Token description" with "' + prompt + ' for ' +
      repoSlug + '"\n' +
    ' - Check "public_repo"\n' +
    ' - Press "Generate Token"\n' +
    '\n' +
    'In a different tab, go to https://travis-ci.org/' +
      repoSlug + '/settings\n' +
    ' - Make sure "Build only if .travis.yml is present" is ON\n' +
    ' - Fill "Name" with "GITHUB_USER" and "Value" with the name of the ' +
      'account you generated the token with. Press "Add"\n' +
    '\n' +
    'Once this is done, commit anything to the repository to restart ' +
      'Travis and it should work :)'
  );
}

const response = {
  // prettier-ignore
  '_text': 'Turn on the lights',
  intent: 'lights',
};

```
