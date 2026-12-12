## tokenizes: tokens

```
enter:list-ordered[0,127] enter:list-item[0,63] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:chunk-text[12,18] enter:data[12,13] exit:data[12,13] enter:data[13,16] exit:data[13,16] enter:data[16,18] exit:data[16,18] exit:chunk-text[12,18] enter:chunk-text[22,35] enter:data[22,35] exit:data[22,35] exit:chunk-text[22,35] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:chunk-text[41,54] enter:data[41,54] exit:data[41,54] exit:chunk-text[41,54] enter:chunk-text[58,62] enter:data[58,59] exit:data[58,59] enter:data[59,62] exit:data[59,62] exit:chunk-text[58,62] exit:list-item[0,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:list-item[64,127] enter:list-item-prefix[64,66] enter:list-item-value[64,65] exit:list-item-value[64,65] enter:list-item-marker[65,66] exit:list-item-marker[65,66] exit:list-item-prefix[64,66] enter:chunk-text[67,71] enter:data[67,71] exit:data[67,71] exit:chunk-text[67,71] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:chunk-text[76,82] enter:data[76,77] exit:data[76,77] enter:data[77,80] exit:data[77,80] enter:data[80,82] exit:data[80,82] exit:chunk-text[76,82] enter:chunk-text[86,99] enter:data[86,99] exit:data[86,99] exit:chunk-text[86,99] enter:line-ending-blank[100,101] exit:line-ending-blank[100,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:chunk-text[105,118] enter:data[105,118] exit:data[105,118] exit:chunk-text[105,118] enter:chunk-text[122,126] enter:data[122,123] exit:data[122,123] enter:data[123,126] exit:data[123,126] exit:chunk-text[122,126] exit:list-item[64,127] exit:list-ordered[0,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:list-unordered[128,253] enter:list-item[128,190] enter:list-item-prefix[128,129] enter:list-item-marker[128,129] exit:list-item-marker[128,129] exit:list-item-prefix[128,129] enter:chunk-text[130,134] enter:data[130,134] exit:data[130,134] exit:chunk-text[130,134] enter:line-ending-blank[135,136] exit:line-ending-blank[135,136] enter:chunk-text[138,145] enter:data[138,140] exit:data[138,140] enter:data[140,143] exit:data[140,143] enter:data[143,145] exit:data[143,145] exit:chunk-text[138,145] enter:chunk-text[148,162] enter:data[148,162] exit:data[148,162] exit:chunk-text[148,162] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:line-ending-blank[164,165] exit:line-ending-blank[164,165] enter:chunk-text[167,181] enter:data[167,181] exit:data[167,181] exit:chunk-text[167,181] enter:chunk-text[184,189] enter:data[184,186] exit:data[184,186] enter:data[186,189] exit:data[186,189] exit:chunk-text[184,189] exit:list-item[128,190] enter:line-ending-blank[190,191] exit:line-ending-blank[190,191] enter:list-item[191,253] enter:list-item-prefix[191,192] enter:list-item-marker[191,192] exit:list-item-marker[191,192] exit:list-item-prefix[191,192] enter:chunk-text[193,197] enter:data[193,197] exit:data[193,197] exit:chunk-text[193,197] enter:line-ending-blank[198,199] exit:line-ending-blank[198,199] enter:chunk-text[201,208] enter:data[201,203] exit:data[201,203] enter:data[203,206] exit:data[203,206] enter:data[206,208] exit:data[206,208] exit:chunk-text[201,208] enter:chunk-text[211,225] enter:data[211,225] exit:data[211,225] exit:chunk-text[211,225] enter:line-ending-blank[226,227] exit:line-ending-blank[226,227] enter:line-ending-blank[227,228] exit:line-ending-blank[227,228] enter:chunk-text[230,244] enter:data[230,244] exit:data[230,244] exit:chunk-text[230,244] enter:chunk-text[247,252] enter:data[247,249] exit:data[247,249] enter:data[249,252] exit:data[249,252] exit:chunk-text[247,252] exit:list-item[191,253] exit:list-unordered[128,253] end=253
```

## parses: tree

```
Root[0,253]
  children[0]: List[0,127] value=1 ordered spread
    children[0]: ListItem[0,63] spread
      children[0]: Paragraph[3,8]
        children: Text[3,7] value="ol01"
      children[1]: Code[12,63] name="js" value="const a = 1;\n\n\nconst b = 2;\n" lang[16,18]
    children[1]: ListItem[64,127] spread
      children[0]: Paragraph[67,72]
        children: Text[67,71] value="ol02"
      children[1]: Code[76,127] name="js" value="const a = 1;\n\n\nconst b = 2;\n" lang[80,82]
  children[1]: List[128,253] spread
    children[0]: ListItem[128,190] spread
      children[0]: Paragraph[130,135]
        children: Text[130,134] value="ul01"
      children[1]: Code[138,190] name="js" value="const a = 1;\n\n\nconst b = 2;\n" lang[143,145]
    children[1]: ListItem[191,253] spread
      children[0]: Paragraph[193,198]
        children: Text[193,197] value="ul02"
      children[1]: Code[201,253] name="js" value="const a = 1;\n\n\nconst b = 2;\n" lang[206,208]
```

## prints {"mode":"beautify"}: code

````
1. ol01
   
   ```js
   const a = 1;
   
   
   const b = 2;
   ```

2. ol02
   
   ```js
   const a = 1;
   
   
   const b = 2;
   ```

- ul01
  
  ```js
  const a = 1;
  
  
  const b = 2;
  ```

- ul02
  
  ```js
  const a = 1;
  
  
  const b = 2;
  ```
````

## prints {"mode":"copy"}: code

````
1. ol01

    ```js
    const a = 1;


    const b = 2;
    ```

2. ol02

    ```js
    const a = 1;


    const b = 2;
    ```

- ul01

    ```js
    const a = 1;


    const b = 2;
    ```

- ul02

    ```js
    const a = 1;


    const b = 2;
    ```

````
